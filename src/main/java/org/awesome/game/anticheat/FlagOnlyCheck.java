package org.awesome.game.anticheat;

import org.awesome.util.RateLimit;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.time.Duration;

public abstract class FlagOnlyCheck extends Check {
    private static final int BAD_TRIES = 3;

    private final RateLimit flagLimit = new RateLimit(1, Duration.ofMinutes(1));
    private int badTries;

    protected FlagOnlyCheck(String name, PacketTypes packetType) {
        super(name, packetType, NEVER_BAN);
    }

    protected boolean applies(Packet packet) {
        return true;
    }

    protected abstract String findProblem(Packet packet);

    @Override
    protected String inspect(Packet packet) {
        if(!applies(packet)) {
            return null;
        }

        String problem = findProblem(packet);
        if(problem == null) {
            badTries = 0;
            return null;
        }

        // one or two can be lag, the packet itself doesnt do anything then
        badTries++;

        return badTries >= BAD_TRIES && flagLimit.tryUse(packet.username()) ? problem : null;
    }
}
