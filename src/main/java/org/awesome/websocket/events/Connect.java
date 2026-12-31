package org.awesome.websocket.events;

import org.awesome.database.operations.OnlineOperations;
import org.awesome.dto.OnlinePlayer;
import org.awesome.game.anticheat.AntiCheatManager;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.mascots.MascotMeetings;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.ServerExit;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.websocket.DisconnectWebsocket;
import org.awesome.websocket.ServerRelay;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectedEvent;

import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class Connect {
    private static final Map<String, String> sessionIds = new ConcurrentHashMap<>();

    @EventListener
    public void onWebsocketConnect(SessionConnectedEvent event) {
        if(event.getUser() == null) {
            return;
        }

        String user = event.getUser().getName();
        disconnect(user, ErrorKey.MULTI_CONNECTIONS);
        deleteSession(user);

        Logger.log(LogType.WEBSOCKET, user + " has now connected to the server");
        disconnectFromOtherServer(user, ErrorKey.MULTI_CONNECTIONS);
        OnlineOperations.addPlayer(GameWorld.fromUser(user).getSchema(), GameWorld.getUsername(user));
        AntiCheatManager.attach(user);
        MascotMeetings.forget(user);
        sessionIds.put(user, StompHeaderAccessor.wrap(event.getMessage()).getSessionId());
        IdleTimer.addPlayer(user);
    }

    public static void disconnectEverywhere(String user) {
        disconnect(user, ErrorKey.WEBSOCKET_DISCONNECTED);
        disconnectFromOtherServer(user, ErrorKey.WEBSOCKET_DISCONNECTED);
    }

    private static void disconnectFromOtherServer(String user, ErrorKey reason) {
        GameWorld world = GameWorld.fromUser(user);
        OnlinePlayer player = OnlineOperations.getPlayer(world.getSchema(), GameWorld.getUsername(user));
        if(player != null && !player.isConnectedHere()) {
            ServerRelay.disconnect(world, player, reason);
        }
    }

    public static Set<String> getUsers() {
        return sessionIds.keySet();
    }

    public static String getSessionId(String user) {
        return sessionIds.get(user);
    }

    public static String getUserBySession(String sessionId) {
        for(String user : sessionIds.keySet()) {
            if(sessionId.equals(sessionIds.get(user))) {
                return user;
            }
        }

        return null;
    }

    public static void disconnect(String user, ErrorKey reason) {
        String sessionId = getSessionId(user);
        if(sessionId != null) {
            DisconnectWebsocket.kickSession(sessionId, reason);
        }
    }

    public static void deleteSession(String user) {
        if(sessionIds.remove(user) == null) {
            return;
        }

        IdleTimer.removePlayer(user);
        AntiCheatManager.detach(user);
        GameWorld world = GameWorld.fromUser(user);
        String username = GameWorld.getUsername(user);
        OnlineOperations.removePlayer(world.getSchema(), username);
        ServerExit.leaveServer(world, username);
    }
}
