package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.THROW_SNOWBALL, old = true)
public class ThrowSnowballPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Map<String, Object> penguinData = (Map<String, Object>) data.get("penguin");

        Map<String, Object> returnData = new HashMap<>();
        returnData.put("x", data.get("x"));
        returnData.put("y", data.get("y"));
        returnData.put("penguin", penguinData);

        GameWorld world = GameWorld.fromPacket(packet);
        messagingTemplate.convertAndSend(world.getTopic("throw_snowball"), Optional.of(returnData));
        if(VerifyPacket.getPacketClaims(data) == null || !(data.get("x") instanceof Number x) || !(data.get("y") instanceof Number y)) {
            return;
        }

        world.getStampManager().onSnowball(world, VerifyPacket.getPacketUsername(data), x.doubleValue(), y.doubleValue(), messagingTemplate);
    }
}
