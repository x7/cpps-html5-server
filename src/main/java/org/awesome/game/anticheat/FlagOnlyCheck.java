package org.awesome.game.anticheat;

import org.awesome.util.RateLimit;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.time.Duration;

public abstract class FlagOnlyCheck extends Check {
    private static final int LAGGY_TRIES = 3;

    private final RateLimit flagLimit = new RateLimit(1, Duration.ofMinutes(1));
    private final int triesToFlag;
    private int badTries;

    protected FlagOnlyCheck(String name, PacketTypes packetType) {
        this(name, packetType, LAGGY_TRIES);
    }

    protected FlagOnlyCheck(String name, PacketTypes packetType, int triesToFlag) {
        super(name, packetType, NEVER_BAN);
        this.triesToFlag = triesToFlag;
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

        return badTries >= triesToFlag && flagLimit.tryUse(packet.username()) ? problem : null;
    }
}
