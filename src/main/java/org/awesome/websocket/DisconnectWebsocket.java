package org.awesome.websocket;

import org.awesome.game.errors.ErrorKey;
import org.awesome.util.Logger;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.WebSocketSession;

import java.io.IOException;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;

public class DisconnectWebsocket {
    private static final int DISCONNECT_DELAY_SECONDS = 3;
    private static final int REASON_CODE = 4000;

    public static void kickSessionLater(String sessionId) {
        CompletableFuture.delayedExecutor(DISCONNECT_DELAY_SECONDS, TimeUnit.SECONDS).execute(() -> kickSession(sessionId, ErrorKey.WEBSOCKET_DISCONNECTED));
    }

    public static void kickSession(String sessionId, ErrorKey reason) {
        WebSocketSession session = WebSocketConfig.WS_SESSIONS.get(sessionId);
        if(session == null) {
            return;
        }

        try {
            session.close(new CloseStatus(REASON_CODE, reason.getKey()));
        } catch(IOException error) {
            Logger.error("Failed to kick session " + sessionId, error);
        }
    }
}
