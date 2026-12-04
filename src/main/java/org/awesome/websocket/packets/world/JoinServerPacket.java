package org.awesome.websocket.packets.world;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.Server;
import org.awesome.game.world.ServerManager;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.JOIN_SERVER)
public class JoinServerPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Map<String, Object> penguinData = (Map<String, Object>) data.get("penguin");
        String username = penguinData.get("username").toString();

        Server server = ServerManager.getServer(String.valueOf(data.get("server_id")));
        if(server == null) {
            sendResponse(messagingTemplate, username, ErrorKey.SERVER_CONNECTION_FAILED);
            return;
        }

        if(server.isFull()) {
            sendResponse(messagingTemplate, username, ErrorKey.SERVER_FULL);
            return;
        }

        ServerManager.removePlayer(username);
        server.addPlayer(username);
        System.out.println(username + " joined " + server.getDisplayName());
        sendResponse(messagingTemplate, username, null);
    }

    // errorKey null means it worked
    private void sendResponse(SimpMessagingTemplate messagingTemplate, String username, ErrorKey errorKey) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", errorKey == null);
        if(errorKey != null) {
            response.put("errorKey", errorKey.getKey());
        }

        messagingTemplate.convertAndSendToUser(username, "/queue/join_server", response);
    }
}
