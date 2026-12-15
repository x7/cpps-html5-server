package org.awesome.websocket.packets.world;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Server;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.JOIN_SERVER, old = true)
public class JoinServerPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Map<String, Object> penguinData = (Map<String, Object>) data.get("penguin");
        String username = penguinData.get("username").toString();
        GameWorld world = GameWorld.fromPacket(packet);
        String user = world.getUser(username);

        Server server = world.getServerManager().getServer(String.valueOf(data.get("server_id")));
        if(server == null) {
            send(messagingTemplate, user, createResponse(ErrorKey.SERVER_CONNECTION_FAILED));
            return;
        }

        if(server.isFull()) {
            send(messagingTemplate, user, createResponse(ErrorKey.SERVER_FULL));
            return;
        }

        world.getServerManager().removePlayer(username);
        server.addPlayer(username);
        world.getStampManager().forget(username);
        System.out.println(username + " joined " + server.getDisplayName());

        int age = PenguinOperations.getPenguinAge(world.getSchema(), username);
        Map<String, Object> response = createResponse(null);
        response.put("server_name", server.getDisplayName());
        response.put("age", age);
        response.put("moderator", PenguinOperations.isModerator(world.getSchema(), username));
        send(messagingTemplate, user, response);
        FriendManager.notifyFriends(world, username, messagingTemplate);
        world.getStampManager().onJoinServer(world, username, age, messagingTemplate);
    }

    // errorKey null means it worked
    private Map<String, Object> createResponse(ErrorKey errorKey) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", errorKey == null);
        if(errorKey != null) {
            response.put("errorKey", errorKey.getKey());
        }

        return response;
    }

    private void send(SimpMessagingTemplate messagingTemplate, String username, Map<String, Object> response) {
        messagingTemplate.convertAndSendToUser(username, "/queue/join_server", response);
    }
}
