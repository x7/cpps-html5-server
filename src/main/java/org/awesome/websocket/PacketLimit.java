package org.awesome.websocket;

import org.awesome.auth.PlayerPrincipal;
import org.awesome.database.operations.LogOperations;
import org.awesome.game.errors.ErrorKey;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.util.RateLimit;
import org.springframework.messaging.simp.SimpMessageType;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;

import java.time.Duration;

public class PacketLimit {
    private static final Duration WINDOW = Duration.ofSeconds(5);
    private static final RateLimit packetLimit = new RateLimit(100, WINDOW);
    private static final RateLimit subscribeLimit = new RateLimit(500, WINDOW);

    public static boolean tryUse(StompHeaderAccessor accessor) {
        RateLimit limit = accessor.getMessageType() == SimpMessageType.MESSAGE ? packetLimit : subscribeLimit;

        return limit.tryUse(accessor.getSessionId());
    }

    public static void forget(String sessionId) {
        packetLimit.forget(sessionId);
        subscribeLimit.forget(sessionId);
    }

    public static void kickSpammer(StompHeaderAccessor accessor) {
        String sessionId = accessor.getSessionId();
        if(WebSocketConfig.WS_SESSIONS.get(sessionId) == null) {
            return;
        }

        DisconnectWebsocket.kickSession(sessionId, ErrorKey.GAME_CHEAT);
        if(accessor.getUser() instanceof PlayerPrincipal player) {
            Logger.log(LogType.WARN, player.getName() + " was kicked for sending too many packets");
            LogOperations.addLog(player.world().getSchema(), "server", "kick", player.username(), "sent too many packets");
        }
    }
}
