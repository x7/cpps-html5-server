package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_IGLOO_LIST, old = true, modern = false)
public class GetIglooListPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        if(VerifyPacket.getPacketClaims(data) == null) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        Map<String, Object> response = new HashMap<>();
        response.put("igloos", world.getRoomManager().getOpenIgloos());
        messagingTemplate.convertAndSendToUser(world.getUser(VerifyPacket.getPacketUsername(data)), "/queue/igloo_list", response);
    }
}
