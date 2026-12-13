package org.awesome.websocket.packets.waddle;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.JOIN_WADDLE, old = true)
public class JoinWaddlePacket extends WaddlePacket {
    @Override
    protected void handle(GameWorld world, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        int id = ((Number) data.get("waddle")).intValue();
        WaddleManager.joinWaddle(world, username, id, messagingTemplate);
    }
}
