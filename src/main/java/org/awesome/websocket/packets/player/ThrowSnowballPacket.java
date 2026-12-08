package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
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

        messagingTemplate.convertAndSend(GameWorld.fromPacket(packet).getTopic("throw_snowball"), Optional.of(returnData));
    }
}
