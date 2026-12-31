package org.awesome.game.moderation;

import org.awesome.auth.PlayerPrincipal;
import org.awesome.database.operations.BanOperations;
import org.awesome.database.operations.LogOperations;
import org.awesome.database.operations.MuteOperations;
import org.awesome.database.operations.OnlineOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.WarningOperations;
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

import java.time.Duration;
import java.time.Instant;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class ModerationManager {
    public static final List<String> BAN_REASONS = List.of("inappropriate_words", "bullying", "personal_info", "cheating");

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

    public static void autoBanCheater(PlayerPrincipal player, String details) {
        Logger.log(LogType.WARN, player.getName() + " was auto banned for cheating");
        banPlayer(player.world(), "server", player.id(), player.username(), null, "cheating", details);
    }

    private static void saveBan(GameWorld world, String moderator, int penguinId, String username, Integer hours, String reason, String note) {
        BanOperations.addBan(world.getSchema(), penguinId, moderator, reason, hours);
        LogOperations.addLog(world.getSchema(), moderator, "ban", username, (getLengthText(hours) + ", " + reason + " " + note).trim());
    }

    private static String getLengthText(Integer hours) {
        if(hours == null) {
            return "permanent";
        }

        return hours == 1 ? "1 hour" : hours + " hours";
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

    public static void warnPlayer(GameWorld world, String moderator, String username, String note) {
        String text = "A moderator warned you";
        WarningOperations.addWarning(world.getSchema(), username);
        LogOperations.addLog(world.getSchema(), moderator, "warn", username, note);
        if(world == GameWorld.MODERN) {
            Messenger.sendToPlayer(world, username, "warning", Map.of("message", text));
            return;
        }

        showNotice(world, username, text + ". Please follow the rules");
    }

    public static void mutePlayer(GameWorld world, String moderator, int penguinId, String username, Integer hours, String note) {
        String length = getLengthText(hours);
        MuteOperations.addMute(world.getSchema(), penguinId, moderator, hours);
        LogOperations.addLog(world.getSchema(), moderator, "mute", username, note.isEmpty() ? length : length + ", " + note);
        showNotice(world, username, "A moderator muted you" + (hours == null ? "" : " for " + length));
    }

    public static void unmutePlayer(GameWorld world, String moderator, int penguinId, String username) {
        MuteOperations.removeMute(world.getSchema(), penguinId);
        LogOperations.addLog(world.getSchema(), moderator, "unmute", username, "");
        showNotice(world, username, "You can chat again");
    }

    public static String getMuteNotice(GameWorld world, int penguinId) {
        Map<String, Object> mute = MuteOperations.getActiveMutes(world.getSchema(), penguinId).get(penguinId);

        return mute == null ? null : "You can't chat, a moderator muted you" + getTimeLeft(mute.get("expires_at"));
    }

    private static String getTimeLeft(Object expiresAt) {
        if(expiresAt == null) {
            return "";
        }

        long seconds = Duration.between(Instant.now(), Instant.parse(expiresAt.toString())).toSeconds();
        if(seconds < 7200) {
            long minutes = Math.ceilDiv(Math.max(1, seconds), 60);

            return ". " + minutes + (minutes == 1 ? " minute left" : " minutes left");
        }

        return seconds < 172800 ? ". " + Math.ceilDiv(seconds, 3600) + " hours left" : ". " + Math.ceilDiv(seconds, 86400) + " days left";
    }

    private static void showNotice(GameWorld world, String username, String text) {
        Messenger.sendToPlayer(world, username, "banned_message", Map.of("username", username, "message", text));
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
            DisconnectWebsocket.kickSessionLater(sessionId);
        }
    }
}
