package org.awesome.game.moderation;

import jakarta.annotation.PostConstruct;
import org.awesome.database.operations.ModerationOperations;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.websocket.DisconnectWebsocket;
import org.awesome.websocket.events.Connect;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;

@Component
public class ModerationManager {
    public static final List<String> BAN_REASONS = List.of("inappropriate_words", "bullying", "personal_info", "cheating");
    private static final int DISCONNECT_DELAY_SECONDS = 3;
    private static ModerationManager instance;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @Autowired
    private DisconnectWebsocket disconnectWebsocket;

    @PostConstruct
    private void init() {
        instance = this;
    }

    public static ModerationManager get() {
        return instance;
    }

    public void banPlayer(GameWorld world, String moderator, int penguinId, String username, Integer hours, String reason, String note) {
        saveBan(world, moderator, penguinId, username, hours, reason, note);
        showPromptAndDisconnect(world.getUser(username), reason, hours);
    }

    public void autoBanOldPlayer(int penguinId, String username, String banWord) {
        saveBan(GameWorld.OLD, "server", penguinId, username, ChatFilter.AUTO_BAN_HOURS, "inappropriate_words", "said " + banWord);

        Map<String, Object> packet = new HashMap<>();
        packet.put("prompt", "auto_ban");
        packet.put("badword", banWord);
        sendAndDisconnect(GameWorld.OLD.getUser(username), packet);
    }

    private void saveBan(GameWorld world, String moderator, int penguinId, String username, Integer hours, String reason, String note) {
        String schema = world.getSchema();
        ModerationOperations.addBan(schema, penguinId, moderator, reason, hours);

        String length = hours == null ? "permanent" : hours + " hours";
        ModerationOperations.addLog(schema, moderator, "ban", username, (length + ", " + reason + " " + note).trim());
    }

    public void unbanPlayer(GameWorld world, String moderator, int penguinId, String username) {
        String schema = world.getSchema();
        ModerationOperations.revokeBans(schema, penguinId, moderator);
        ModerationOperations.addLog(schema, moderator, "unban", username, "");
    }

    public boolean kickPlayer(GameWorld world, String moderator, String username) {
        String user = world.getUser(username);
        if(getOnlineName(user) == null) {
            return false;
        }

        ModerationOperations.addLog(world.getSchema(), moderator, "kick", username, "");
        showPromptAndDisconnect(user, "kick", null);

        return true;
    }

    public boolean isOnline(GameWorld world, String username) {
        return getOnlineName(world.getUser(username)) != null;
    }

    public String getOnlineName(String user) {
        for(String name : Connect.getConnections().keySet()) {
            if(name.equalsIgnoreCase(user)) {
                return name;
            }
        }

        return null;
    }

    public String getRoomName(GameWorld world, String username) {
        String onlineName = getOnlineName(world.getUser(username));
        if(onlineName == null) {
            return null;
        }

        Room room = world.getRoomManager().getRoomByPlayerUsername(GameWorld.getUsername(onlineName));
        if(room == null) {
            return null;
        }

        return room.getDisplayName();
    }

    private void showPromptAndDisconnect(String username, String prompt, Integer hours) {
        Map<String, Object> packet = new HashMap<>();
        packet.put("prompt", prompt);
        packet.put("hours", hours);
        sendAndDisconnect(username, packet);
    }

    private void sendAndDisconnect(String username, Map<String, Object> packet) {
        String onlineName = getOnlineName(username);
        if(onlineName == null) {
            return;
        }

        messagingTemplate.convertAndSendToUser(onlineName, "/queue/moderation", packet);

        String sessionId = Connect.getConnections().get(onlineName);
        CompletableFuture.delayedExecutor(DISCONNECT_DELAY_SECONDS, TimeUnit.SECONDS).execute(() -> {
            disconnectWebsocket.kickSession(sessionId);
        });
    }
}
