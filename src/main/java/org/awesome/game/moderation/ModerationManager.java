package org.awesome.game.moderation;

import org.awesome.database.operations.BanOperations;
import org.awesome.database.operations.LogOperations;
import org.awesome.database.operations.OnlineOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.OnlinePlayer;
import org.awesome.dto.PenguinData;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.world.GameWorld;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.websocket.DisconnectWebsocket;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.ServerRelay;
import org.awesome.websocket.events.Connect;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;

public class ModerationManager {
    public static final List<String> BAN_REASONS = List.of("inappropriate_words", "bullying", "personal_info", "cheating");
    private static final int DISCONNECT_DELAY_SECONDS = 3;

    public static void banPlayer(GameWorld world, String moderator, int penguinId, String username, Integer hours, String reason, String note) {
        saveBan(world, moderator, penguinId, username, hours, reason, note);
        showPromptAndDisconnect(world, username, reason, hours);
    }

    public static void autoBan(GameWorld world, String username, String banWord) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        if(penguin == null) {
            return;
        }

        Logger.log(LogType.WARN, username + " was auto banned for saying " + banWord);
        saveBan(world, "server", penguin.getId(), penguin.getUsername(), ChatFilter.AUTO_BAN_HOURS, "inappropriate_words", "said " + banWord);
        if(world == GameWorld.OLD) {
            sendAndDisconnect(world, penguin.getUsername(), Map.of("prompt", "auto_ban", "badword", banWord));
            return;
        }

        showPromptAndDisconnect(world, penguin.getUsername(), "inappropriate_words", ChatFilter.AUTO_BAN_HOURS);
    }

    private static void saveBan(GameWorld world, String moderator, int penguinId, String username, Integer hours, String reason, String note) {
        String banLength = hours == null ? "permanent" : hours + " hours";
        BanOperations.addBan(world.getSchema(), penguinId, moderator, reason, hours);
        LogOperations.addLog(world.getSchema(), moderator, "ban", username, (banLength + ", " + reason + " " + note).trim());
    }

    public static void unbanPlayer(GameWorld world, String moderator, int penguinId, String username) {
        BanOperations.revokeBans(world.getSchema(), penguinId, moderator);
        LogOperations.addLog(world.getSchema(), moderator, "unban", username, "");
    }

    public static boolean kickPlayer(GameWorld world, String moderator, String username) {
        if(OnlineOperations.getPlayer(world.getSchema(), username) == null) {
            return false;
        }

        LogOperations.addLog(world.getSchema(), moderator, "kick", username, "");
        showPromptAndDisconnect(world, username, "kick", null);

        return true;
    }

    private static void showPromptAndDisconnect(GameWorld world, String username, String prompt, Integer hours) {
        Map<String, Object> message = new HashMap<>();
        message.put("prompt", prompt);
        message.put("hours", hours);
        sendAndDisconnect(world, username, message);
    }

    public static void sendAndDisconnect(GameWorld world, String username, Object message) {
        OnlinePlayer player = OnlineOperations.getPlayer(world.getSchema(), username);
        if(player == null) {
            return;
        }

        if(!player.isConnectedHere()) {
            ServerRelay.moderate(world, player, message);
            return;
        }

        Messenger.sendToPlayer(world, player.username(), "moderation", message);

        String sessionId = Connect.getSessionId(world.getUser(player.username()));
        if(sessionId != null) {
            CompletableFuture.delayedExecutor(DISCONNECT_DELAY_SECONDS, TimeUnit.SECONDS).execute(() -> DisconnectWebsocket.kickSession(sessionId));
        }
    }
}
