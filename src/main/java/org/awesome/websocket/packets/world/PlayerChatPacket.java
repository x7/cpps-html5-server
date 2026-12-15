package org.awesome.websocket.packets.world;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.ModerationOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.game.world.Room;
import org.awesome.game.world.GameWorld;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.moderation.ModerationManager;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PLAYER_CHAT, old = true)
public class PlayerChatPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Map<String, Object> penguinData = (Map<String, Object>) data.get("penguin");
        String message = data.get("message").toString();
        String emoji = data.get("emoji").toString();
        GameWorld world = GameWorld.fromPacket(packet);

        if(!emoji.isEmpty() && !world.isEmoteAvailable(emoji)) {
            return;
        }

        String username = penguinData.get("username").toString();
        String room = getRoomName(world, data.get("currentRoom"));
        ChatFilter filter = world.getChatFilter();
        String banWord = filter.findBanWord(message);
        if(banWord != null && world == GameWorld.MODERN) {
            String status = handleBanWord(world, messagingTemplate, username, banWord, message);
            ModerationOperations.addChat(username, room, message, status);
            return;
        }

        if(banWord != null) {
            ModerationOperations.addChat(world.getSchema(), username, room, message, "banned");
            autoBanOld(username, banWord);
            return;
        }

        // if the word is bad we only send it back to the original client not the others
        if(filter.isBlocked(message)) {
            ModerationOperations.addChat(world.getSchema(), username, room, message, "blocked");
            Map<String, Object> blocked = Map.of("message", message, "username", username);
            messagingTemplate.convertAndSendToUser(world.getUser(username), "/queue/banned_message", blocked);
            sendToModerators(world, messagingTemplate, data.get("currentRoom"), blocked);
            return;
        }

        if(!message.isEmpty()) {
            ModerationOperations.addChat(world.getSchema(), username, room, message, "sent");
        }

        Map<String, Object> chatMessage = new HashMap<>();
        chatMessage.put("penguin", penguinData);
        chatMessage.put("emoji", emoji);
        chatMessage.put("message", message);
        messagingTemplate.convertAndSend(world.getTopic("player_chat"), Optional.of(chatMessage));
        if(!emoji.isEmpty()) {
            world.getStampManager().onEmote(world, username, emoji, messagingTemplate);
        }
    }

    // each user gets 3 warnings will save this in a database later so its stored and not reset on each join
    private String getRoomName(GameWorld world, Object roomKey) {
        Room room = world.getRoomManager().getRoom(String.valueOf(roomKey));
        if(room == null) {
            return String.valueOf(roomKey);
        }

        return room.getDisplayName();
    }

    private String handleBanWord(GameWorld world, SimpMessagingTemplate messagingTemplate, String username, String banWord, String message) {
        int warnings = ChatFilter.addWarning(username);
        if(warnings <= ChatFilter.MAX_WARNINGS) {
            System.out.println(username + " was warned (" + warnings + "/" + ChatFilter.MAX_WARNINGS + ") for saying " + banWord);
            sendToSender(messagingTemplate, username, "warning", "message", message);
            return "warned";
        }

        ChatFilter.clearWarnings(username);
        PenguinData penguin = PenguinOperations.getPenguinByUsername(username);
        if(penguin == null) {
            return "banned";
        }

        System.out.println(username + " was auto banned for saying " + banWord);
        ModerationManager.get().banPlayer(world, "server", penguin.getId(), penguin.getUsername(), ChatFilter.AUTO_BAN_HOURS, "inappropriate_words", "said " + banWord);

        return "banned";
    }

    private void autoBanOld(String username, String banWord) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(GameWorld.OLD.getSchema(), username);
        if(penguin == null) {
            return;
        }

        System.out.println(username + " was auto banned on old for saying " + banWord);
        ModerationManager.get().autoBanOldPlayer(penguin.getId(), penguin.getUsername(), banWord);
    }

    private void sendToModerators(GameWorld world, SimpMessagingTemplate messagingTemplate, Object roomKey, Map<String, Object> blocked) {
        Room room = world.getRoomManager().getRoom(String.valueOf(roomKey));
        if(room == null) {
            return;
        }

        for(Player player : room.getPlayersInRoom()) {
            String name = player.getUsername();
            if(name.equalsIgnoreCase(blocked.get("username").toString()) || !PenguinOperations.isModerator(world.getSchema(), name)) {
                continue;
            }

            messagingTemplate.convertAndSendToUser(world.getUser(name), "/queue/banned_message", blocked);
        }
    }

    private void sendToSender(SimpMessagingTemplate messagingTemplate, String username, String queue, String key, String value) {
        Map<String, Object> response = new HashMap<>();
        response.put(key, value);
        messagingTemplate.convertAndSendToUser(username, "/queue/" + queue, response);
    }
}
