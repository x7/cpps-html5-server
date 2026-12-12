package org.awesome.websocket.packets.puffle;

import org.awesome.auth.PlayerPrincipal;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

public abstract class PufflePacket implements PacketHandler {
    protected abstract void handle(GameWorld world, int userId, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate);

    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        PlayerPrincipal player = VerifyPacket.getPlayer(data);
        if(player == null) {
            return;
        }

        int userId = player.id();
        handle(GameWorld.fromPacket(packet), userId, VerifyPacket.getPacketUsername(data), data, messagingTemplate);
    }
}
