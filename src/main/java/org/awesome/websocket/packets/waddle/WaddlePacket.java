package org.awesome.websocket.packets.waddle;

import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

public abstract class WaddlePacket implements PacketHandler {
    protected abstract void handle(GameWorld world, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate);

    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        if(VerifyPacket.getPlayer(data) == null) {
            return;
        }

        handle(GameWorld.fromPacket(packet), VerifyPacket.getPacketUsername(data), data, messagingTemplate);
    }
}
