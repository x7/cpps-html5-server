package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.FlagOnlyCheck;
import org.awesome.game.world.CoinDigging;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class DigCheck extends FlagOnlyCheck {
    // a few steps outside is fine
    private static final int LEEWAY = 100;

    public DigCheck() {
        super("Mine digging", PacketTypes.DIG_COINS);
    }

    @Override
    protected String findProblem(Packet packet) {
        String problem = CoinDigging.findProblem(packet, LEEWAY);

        return problem == null ? null : "tried to dig while " + problem;
    }
}
