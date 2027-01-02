package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.Check;
import org.awesome.util.RateLimit;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.time.Duration;

public class StampCheck extends Check {
    private final RateLimit burstLimit = new RateLimit(12, Duration.ofSeconds(10));
    private final RateLimit longLimit = new RateLimit(40, Duration.ofMinutes(5));

    public StampCheck() {
        super("Stamps", PacketTypes.EARN_STAMP, 5);
    }

    @Override
    protected String inspect(Packet packet) {
        String username = packet.username();
        if(burstLimit.tryUse(username) && longLimit.tryUse(username)) {
            return null;
        }

        return "too many stamps at once, tried stamp " + packet.getNumber("stamp_id");
    }
}
