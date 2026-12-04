package org.awesome.websocket.packets.world;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.ModerationOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.dto.PenguinData;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.moderation.ModerationManager;
import org.awesome.game.world.EmojiManager;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PLAYER_CHAT)
public class PlayerChatPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Map<String, Object> penguinData = (Map<String, Object>) data.get("penguin");
        String message = data.get("message").toString();
        String emoji = data.get("emoji").toString();

        if(!emoji.isEmpty()) {
            JsonNode emojiNode = EmojiManager.getEmoji(emoji);
            if(emojiNode == null || !emojiNode.get("available").asBoolean()) {
                return;
            }
        }

        String username = penguinData.get("username").toString();
        String room = getRoomName(data.get("currentRoom"));
        String banWord = ChatFilter.findBanWord(message);
        if(banWord != null) {
            String status = handleBanWord(messagingTemplate, username, banWord, message);
            ModerationOperations.addChat(username, room, message, status);
            return;
        }

        // if the word is bad we only send it back to the original client not the others
        if(ChatFilter.isBlocked(message)) {
            ModerationOperations.addChat(username, room, message, "blocked");
            sendToSender(messagingTemplate, username, "banned_message", "message", message);
            return;
        }

        if(!message.isEmpty()) {
            ModerationOperations.addChat(username, room, message, "sent");
        }

        Map<String, Object> chatMessage = new HashMap<>();
        chatMessage.put("penguin", penguinData);
        chatMessage.put("emoji", emoji);
        chatMessage.put("message", message);
        messagingTemplate.convertAndSend("/client/player_chat", Optional.of(chatMessage));
    }

    // each user gets 3 warnings will save this in a database later so its stored and not reset on each join
    private String getRoomName(Object roomKey) {
        Room room = RoomManager.getRoom(String.valueOf(roomKey));
        if(room == null) {
            return String.valueOf(roomKey);
        }

        return room.getDisplayName();
    }

    private String handleBanWord(SimpMessagingTemplate messagingTemplate, String username, String banWord, String message) {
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
        ModerationManager.get().banPlayer("server", penguin.getId(), penguin.getUsername(), ChatFilter.AUTO_BAN_HOURS, "inappropriate_words", "said " + banWord);

        return "banned";
    }

    private void sendToSender(SimpMessagingTemplate messagingTemplate, String username, String queue, String key, String value) {
        Map<String, Object> response = new HashMap<>();
        response.put(key, value);
        messagingTemplate.convertAndSendToUser(username, "/queue/" + queue, response);
    }
}
