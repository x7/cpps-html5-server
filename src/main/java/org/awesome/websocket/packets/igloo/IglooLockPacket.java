package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.IGLOO_LOCK, old = true, modern = false)
public class IglooLockPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        if(VerifyPacket.getPacketClaims(data) == null) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        boolean locked = Boolean.TRUE.equals(data.get("locked"));
        world.getRoomManager().setIglooOpen(VerifyPacket.getPacketUsername(data), !locked);
    }
}
