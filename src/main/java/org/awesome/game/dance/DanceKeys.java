package org.awesome.game.dance;

import org.awesome.websocket.packets.Packet;

import java.util.ArrayList;
import java.util.List;

public record DanceKeys(int seed, int difficulty, List<Key> keys) {
    public record Key(double time, int type, boolean down) {
    }

    public static DanceKeys read(Packet packet) {
        int difficulty = packet.getNumber("difficulty", -1);
        if(!DanceRun.isDifficulty(difficulty) || !(packet.data().get("keys") instanceof List<?> sentKeys)) {
            return null;
        }

        List<Key> keys = new ArrayList<>();
        for(Object sentKey : sentKeys) {
            Key key = readKey(sentKey);
            if(key == null) {
                return null;
            }

            keys.add(key);
        }

        return new DanceKeys(packet.getNumber("seed", 0), difficulty, keys);
    }

    private static Key readKey(Object sentKey) {
        if(!(sentKey instanceof List<?> parts) || parts.size() != 3) {
            return null;
        }

        if(!(parts.get(0) instanceof Number time) || !(parts.get(1) instanceof Number type) || !(parts.get(2) instanceof Boolean down)) {
            return null;
        }

        return Double.isFinite(time.doubleValue()) ? new Key(time.doubleValue(), type.intValue(), down) : null;
    }
}
