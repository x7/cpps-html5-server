package org.awesome.websocket.packets.stamps;

import io.jsonwebtoken.Claims;
import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.StampOperations;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_RECENT_STAMPS, old = true)
public class GetRecentStampsPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Claims jwt = VerifyPacket.getPacketClaims(data);
        if(jwt == null) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        int userId = Integer.parseInt(jwt.get("user_id").toString());
        String username = world.getUser(VerifyPacket.getPacketUsername(data));
        messagingTemplate.convertAndSendToUser(username, "/queue/recent_stamps", Map.of("stamps", StampOperations.takeRecentStamps(world.getSchema(), userId)));
    }
}
