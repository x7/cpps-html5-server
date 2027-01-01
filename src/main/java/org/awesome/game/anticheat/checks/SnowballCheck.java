package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.FlagOnlyCheck;
import org.awesome.util.RateLimit;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.player.ThrowSnowballPacket;

import java.time.Duration;
import java.util.Locale;

public class SnowballCheck extends FlagOnlyCheck {
    // every throw is a key and a click, so this is out of reach even after a lag spike
    private final RateLimit throwLimit = new RateLimit(100, Duration.ofSeconds(20));

    public SnowballCheck() {
        super("Snowballs", PacketTypes.THROW_SNOWBALL, 1);
    }

    @Override
    protected String findProblem(Packet packet) {
        Double x = packet.getDecimal("x");
        Double y = packet.getDecimal("y");
        if(x != null && y != null && !ThrowSnowballPacket.isInRoom(x, y)) {
            return String.format(Locale.ROOT, "threw a snowball outside the room at %.0f, %.0f", x, y);
        }

        return throwLimit.tryUse(packet.username()) ? null : "threw over 100 snowballs in 20 seconds";
    }
}
