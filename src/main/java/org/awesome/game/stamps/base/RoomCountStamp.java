package org.awesome.game.stamps.base;

import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public abstract class RoomCountStamp extends StampHandler {
    private final Map<String, Integer> counts = new ConcurrentHashMap<>();
    private final int needed;

    protected RoomCountStamp(int needed) {
        this.needed = needed;
    }

    protected void addCount(StampEvent event) {
        if(counts.merge(event.username(), 1, Integer::sum) >= needed) {
            award(event);
        }
    }

    protected void resetCount(String username) {
        counts.remove(username);
    }

    @Override
    public void onJoinRoom(StampEvent event) {
        resetCount(event.username());
    }

    @Override
    public void onLeave(String username) {
        resetCount(username);
    }
}
