package org.awesome.websocket.packets.world;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.LogOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.WarningOperations;
import org.awesome.dto.Player;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.moderation.ModerationManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.util.RateLimit;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.time.Duration;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PLAYER_CHAT, old = true, inServer = true)
public class PlayerChatPacket implements PacketHandler {
    private static final int MAX_MESSAGE_LENGTH = 48;
    private static final RateLimit chatLimit = new RateLimit(5, Duration.ofSeconds(5));

    public static void forget(String user) {
        chatLimit.forget(user);
    }

    @Override
    public void handle(Packet packet) {
        GameWorld world = packet.world();
        String message = packet.getText("message");
        String emoji = packet.getText("emoji");
        if(!emoji.isEmpty() && !world.isEmoteAvailable(emoji)) {
            return;
        }

        boolean tooLong = message.length() > MAX_MESSAGE_LENGTH && !world.getSafeChat().isSafe(message);
        if(tooLong || !chatLimit.tryUse(packet.player().getName())) {
            return;
        }

        String muteNotice = message.isEmpty() ? null : ModerationManager.getMuteNotice(world, packet.userId());
        if(muteNotice != null) {
            saveMessage(packet, message, "muted");
            packet.reply("banned_message", Map.of("message", muteNotice, "username", packet.username()));
            return;
        }

        String banWord = world.getChatFilter().findBanWord(message);
        if(banWord != null) {
            handleBanWord(packet, message, banWord);
            return;
        }

        if(world.getChatFilter().isBlocked(message)) {
            saveMessage(packet, message, "blocked");
            sendBlockedMessage(packet, message);
            return;
        }

        if(packet.server().isSafeChatOnly() && !world.getSafeChat().isSafe(message)) {
            saveMessage(packet, message, "blocked");
            return;
        }

        if(!message.isEmpty()) {
            saveMessage(packet, message, "sent");
        }

        Messenger.sendToServer(packet.server(), "player_chat", Map.of("penguin", packet.playerInfo(), "emoji", emoji, "message", message));
        if(!emoji.isEmpty()) {
            world.getStampManager().onEmote(world, packet.username(), emoji);
        }
    }

    private void saveMessage(Packet packet, String message, String status) {
        LogOperations.addChat(packet.schema(), packet.username(), packet.server().getDisplayName(), packet.roomName(), message, status);
    }

    private void handleBanWord(Packet packet, String message, String banWord) {
        String username = packet.username();
        if(packet.world() == GameWorld.MODERN && WarningOperations.addWarning(packet.schema(), username) <= ChatFilter.MAX_WARNINGS) {
            Logger.log(LogType.WARN, username + " was warned for saying " + banWord);
            packet.reply("warning", Map.of("message", message));
            saveMessage(packet, message, "warned");
            return;
        }

        if(packet.world() == GameWorld.MODERN) {
            WarningOperations.clearWarnings(packet.schema(), username);
        }

        saveMessage(packet, message, "banned");
        ModerationManager.autoBan(packet.world(), username, banWord);
    }

    private void sendBlockedMessage(Packet packet, String message) {
        Map<String, Object> blockedMessage = Map.of("message", message, "username", packet.username());
        packet.reply("banned_message", blockedMessage);

        Room room = packet.world().getServerManager().getPlayerRoom(packet.username());
        if(room == null) {
            return;
        }

        for(Player player : room.getPlayers()) {
            String username = player.getUsername();
            if(!username.equalsIgnoreCase(packet.username()) && PenguinOperations.isModerator(packet.schema(), username)) {
                Messenger.sendToPlayer(packet.world(), username, "banned_message", blockedMessage);
            }
        }
    }
}
