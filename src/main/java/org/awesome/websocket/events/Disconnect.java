package org.awesome.websocket.events;

import org.awesome.game.friends.FriendManager;
import org.awesome.game.world.Room;
import org.awesome.game.puffles.PuffleManager;
import org.awesome.game.tables.TableManager;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.cardjitsu.CardMatchmaking;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.GameWorld;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectedEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Component
public class Disconnect {
    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @EventListener
    public void onWebsocketDisconnect(SessionDisconnectEvent event) {
        String sessionId = event.getSessionId();
        Map<String, String> session = Connect.getConnectionBySessionId(sessionId);

        if(session == null) {
            System.out.println("No connection found to remove");
            return;
        }

        Map.Entry<String, String> firstEntry = session.entrySet().iterator().next();
        Connect.deleteSession(firstEntry.getKey());
        GameWorld world = GameWorld.fromUser(firstEntry.getKey());
        String username = GameWorld.getUsername(firstEntry.getKey());
        Map<String, Object> a = new HashMap<>();
        a.put("username", username);

        Room room = world.getRoomManager().getRoomByPlayerUsername(username);
        if(room != null) {
            world.getRoomManager().removePlayer(room, room.getPlayerByUsername(username));
        }

        world.getRoomManager().setIglooOpen(username, false);
        if(world == GameWorld.OLD) {
            PuffleManager.onDisconnect(world, username);
        }

        WaddleManager.onDisconnect(world, username, messagingTemplate);
        TableManager.onDisconnect(world, username, messagingTemplate);
        CardJitsuManager.onDisconnect(world, username);
        MinigameManager.forget(world, username);
        CardMatchmaking.leave(world, username, messagingTemplate);

        messagingTemplate.convertAndSend(world.getTopic("disconnect"), Optional.of(a));
        FriendManager.clearRequests(world, username);
        world.getStampManager().forget(username);
        FriendManager.notifyFriends(world, username, messagingTemplate);
    }
}
