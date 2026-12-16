package org.awesome.websocket;

import org.awesome.util.Logger;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.WebSocketSession;

import java.io.IOException;

public class DisconnectWebsocket {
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
