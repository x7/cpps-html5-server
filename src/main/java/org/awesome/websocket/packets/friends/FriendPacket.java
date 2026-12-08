package org.awesome.websocket.packets.friends;

import io.jsonwebtoken.Claims;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

// what every friend packet needs who sent it and who its about
public record FriendPacket(GameWorld world, int userId, String username, PenguinData target) {
    public static FriendPacket fromPacket(Map<String, Object> packet) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Claims jwt = VerifyPacket.getPacketClaims(data);
        if(jwt == null) {
            return null;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        PenguinData target = PenguinOperations.getPenguinByUsername(world.getSchema(), String.valueOf(data.get("target")));
        if(target == null) {
            return null;
        }

        int userId = Integer.parseInt(jwt.get("user_id").toString());

        return new FriendPacket(world, userId, VerifyPacket.getPacketUsername(data), target);
    }

    public String schema() {
        return world.getSchema();
    }

    public boolean isSelf() {
        return target.getId() == userId;
    }

    public void send(SimpMessagingTemplate messagingTemplate, String to, String queue, Object payload) {
        messagingTemplate.convertAndSendToUser(world.getUser(to), "/queue/" + queue, payload);
    }
}
