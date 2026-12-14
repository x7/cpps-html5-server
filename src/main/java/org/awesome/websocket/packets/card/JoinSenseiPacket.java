package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.cardjitsu.CardMatchmaking;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.waddle.WaddlePacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.JOIN_SENSEI, old = true)
public class JoinSenseiPacket extends WaddlePacket {
    @Override
    protected void handle(GameWorld world, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        CardMatchmaking.joinSensei(world, username, messagingTemplate);
    }
}
