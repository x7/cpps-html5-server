package org.awesome.websocket;

import org.awesome.util.Logger;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.WebSocketSession;

import java.io.IOException;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;

public class DisconnectWebsocket {
    private static final int DISCONNECT_DELAY_SECONDS = 3;

    public static void kickSessionLater(String sessionId) {
        CompletableFuture.delayedExecutor(DISCONNECT_DELAY_SECONDS, TimeUnit.SECONDS).execute(() -> kickSession(sessionId));
    }

    public static void kickSession(String sessionId) {
        WebSocketSession session = WebSocketConfig.WS_SESSIONS.get(sessionId);
        if(session == null) {
            return;
        }

        try {
            session.close(CloseStatus.NORMAL);
        } catch(IOException error) {
            Logger.error("Failed to kick session " + sessionId, error);
        }
    }
}
