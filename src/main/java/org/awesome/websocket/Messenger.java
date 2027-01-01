package org.awesome.websocket;

import org.awesome.database.operations.OnlineOperations;
import org.awesome.dto.OnlinePlayer;
import org.awesome.dto.Player;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.util.Logger;
import org.awesome.websocket.events.Connect;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;

@Component
public class Messenger {
    private static SimpMessagingTemplate messagingTemplate;

    public Messenger(SimpMessagingTemplate messagingTemplate) {
        Messenger.messagingTemplate = messagingTemplate;
    }

    public static void sendToPlayer(GameWorld world, String username, String queue, Object message) {
        if(Connect.getSessionId(world.getUser(username)) != null) {
            sendToConnectedPlayer(world, username, queue, message);
            return;
        }

        OnlinePlayer player = OnlineOperations.getPlayer(world.getSchema(), username);
        if(player != null && !player.isConnectedHere()) {
            ServerRelay.sendToPlayer(world, player, queue, message);
        }
    }

    static void sendToConnectedPlayer(GameWorld world, String username, String queue, Object message) {
        Logger.packetOut(world.getUser(username), queue, message);
        messagingTemplate.convertAndSendToUser(world.getUser(username), "/queue/" + queue, message);
    }

    public static void sendToRoom(GameWorld world, Room room, String queue, Object message) {
        if(room == null) {
            return;
        }

        for(Player player : room.getPlayers()) {
            if(Connect.getSessionId(world.getUser(player.getUsername())) != null) {
                sendToConnectedPlayer(world, player.getUsername(), queue, message);
            }
        }
    }
}
