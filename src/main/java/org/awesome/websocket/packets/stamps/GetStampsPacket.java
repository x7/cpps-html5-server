package org.awesome.websocket.packets.stamps;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.StampOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_STAMPS, old = true)
public class GetStampsPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        if(VerifyPacket.getPacketClaims(data) == null) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        String username = VerifyPacket.getPacketUsername(data);
        PenguinData target = PenguinOperations.getPenguinByUsername(world.getSchema(), String.valueOf(data.getOrDefault("target", username)));
        if(target == null) {
            return;
        }

        Map<String, Object> response = new HashMap<>();
        response.put("username", target.getUsername());
        response.put("stamps", StampOperations.getStamps(world.getSchema(), target.getId()));
        messagingTemplate.convertAndSendToUser(world.getUser(username), "/queue/stamps", response);
    }
}
