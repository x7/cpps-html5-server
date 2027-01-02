package org.awesome.game.anticheat;

import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.util.concurrent.TimeUnit;

public abstract class Check {
    protected static final int NEVER_BAN = 0;
    private static final long FORGIVE_TIME = TimeUnit.MINUTES.toNanos(10);

    private final String name;
    private final PacketTypes packetType;
    private final int maxFlags;
    private int flags;
    private long lastFlag;

    protected Check(String name, PacketTypes packetType, int maxFlags) {
        this.name = name;
        this.packetType = packetType;
        this.maxFlags = maxFlags;
    }

    protected abstract String inspect(Packet packet);

    public boolean watches(PacketTypes type) {
        return packetType == type;
    }

    // false lets the packet through anyway
    protected boolean blocks() {
        return true;
    }

    protected boolean forgivesFlags() {
        return true;
    }

    public void addFlag() {
        long now = System.nanoTime();
        if(forgivesFlags() && now - lastFlag >= FORGIVE_TIME) {
            flags = 0;
        }

        flags++;
        lastFlag = now;
    }

    public boolean isOverLimit() {
        return maxFlags != NEVER_BAN && flags >= maxFlags;
    }

    public String describe(String reason) {
        if(maxFlags == NEVER_BAN) {
            return name + ", " + reason;
        }

        return name + ", " + reason + " (" + flags + "/" + maxFlags + ")";
    }
}
