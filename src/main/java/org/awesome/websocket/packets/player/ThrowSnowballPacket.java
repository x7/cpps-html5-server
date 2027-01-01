package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.world.GameWorld;
import org.awesome.util.RateLimit;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.time.Duration;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.THROW_SNOWBALL, old = true, inServer = true)
public class ThrowSnowballPacket implements PacketHandler {
    private static final int ROOM_WIDTH = 1520;
    private static final int ROOM_HEIGHT = 960;
    private static final RateLimit throwLimit = new RateLimit(10, Duration.ofSeconds(2));

    public static void forget(String user) {
        throwLimit.forget(user);
    }

    public static boolean isInRoom(double x, double y) {
        return x >= 0 && x <= ROOM_WIDTH && y >= 0 && y <= ROOM_HEIGHT;
    }

    @Override
    public void handle(Packet packet) {
        Double x = packet.getDecimal("x");
        Double y = packet.getDecimal("y");
        if(x == null || y == null || !isInRoom(x, y) || !throwLimit.tryUse(packet.player().getName())) {
            return;
        }

        packet.sendToRoom("throw_snowball", Map.of("x", x, "y", y, "penguin", packet.playerInfo()));

        GameWorld world = packet.world();
        world.getStampManager().onSnowball(world, packet.username(), x, y);
    }
}
