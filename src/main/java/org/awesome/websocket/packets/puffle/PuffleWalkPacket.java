package org.awesome.websocket.packets.puffle;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.puffles.PuffleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PUFFLE_WALK, old = true, modern = false)
public class PuffleWalkPacket extends PufflePacket {
    @Override
    protected void handle(GameWorld world, int userId, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        if(Boolean.TRUE.equals(data.get("walking"))) {
            PuffleManager.startWalking(world, userId, username, data, messagingTemplate);
            return;
        }

        PuffleManager.stopWalking(world, userId, username, messagingTemplate);
    }
}
