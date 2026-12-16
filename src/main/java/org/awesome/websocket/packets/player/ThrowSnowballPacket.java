package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.THROW_SNOWBALL, old = true, inServer = true)
public class ThrowSnowballPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        GameWorld world = packet.world();
        Object x = packet.data().get("x");
        Object y = packet.data().get("y");

        Map<String, Object> message = new HashMap<>();
        message.put("x", x);
        message.put("y", y);
        message.put("penguin", packet.playerInfo());
        Messenger.sendToServer(packet.server(), "throw_snowball", message);
        if(x instanceof Number targetX && y instanceof Number targetY) {
            world.getStampManager().onSnowball(world, packet.username(), targetX.doubleValue(), targetY.doubleValue());
        }
    }
}
