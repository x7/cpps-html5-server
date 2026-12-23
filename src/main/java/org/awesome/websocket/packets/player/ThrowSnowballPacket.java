package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.THROW_SNOWBALL, old = true, inServer = true)
public class ThrowSnowballPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Double x = packet.getDecimal("x");
        Double y = packet.getDecimal("y");
        if(x == null || y == null) {
            return;
        }

        Messenger.sendToServer(packet.server(), "throw_snowball", Map.of("x", x, "y", y, "penguin", packet.playerInfo()));

        GameWorld world = packet.world();
        world.getStampManager().onSnowball(world, packet.username(), x, y);
    }
}
