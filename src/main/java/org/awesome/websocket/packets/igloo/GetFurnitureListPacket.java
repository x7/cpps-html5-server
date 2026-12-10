package org.awesome.websocket.packets.igloo;

import io.jsonwebtoken.Claims;
import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooInventoryOperations;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_FURNITURE_LIST, old = true, modern = true)
public class GetFurnitureListPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Claims jwt = VerifyPacket.getPacketClaims(data);
        if(jwt == null) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        int userId = Integer.parseInt(jwt.get("user_id").toString());

        Map<String, Object> response = new HashMap<>();
        response.put("furniture", IglooInventoryOperations.getFurniture(world.getSchema(), userId));
        response.put("igloos", IglooInventoryOperations.getOwnedIds(world.getSchema(), userId, "igloo"));
        response.put("floors", IglooInventoryOperations.getOwnedIds(world.getSchema(), userId, "floor"));
        response.put("locations", IglooInventoryOperations.getOwnedIds(world.getSchema(), userId, "location"));
        messagingTemplate.convertAndSendToUser(world.getUser(VerifyPacket.getPacketUsername(data)), "/queue/furniture_list", response);
    }
}
