package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.Check;
import org.awesome.game.world.CoinDigging;
import org.awesome.util.RateLimit;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.time.Duration;

public class DigCheck extends Check {
    // walks that get cut short arent reported, so they can be a few steps off
    private static final int LEEWAY = 100;
    private static final int BAD_DIGS = 3;

    private final RateLimit flagLimit = new RateLimit(1, Duration.ofMinutes(1));
    private int badDigs;

    public DigCheck() {
        super("Mine digging", PacketTypes.DIG_COINS, NEVER_BAN);
    }

    @Override
    protected String inspect(Packet packet) {
        String problem = CoinDigging.findProblem(packet, LEEWAY);
        if(problem == null) {
            badDigs = 0;
            return null;
        }

        // one or two can be lag while changing rooms or clothes
        badDigs++;
        if(badDigs < BAD_DIGS || !flagLimit.tryUse(packet.username())) {
            return null;
        }

        return "tried to dig while " + problem;
    }
}
