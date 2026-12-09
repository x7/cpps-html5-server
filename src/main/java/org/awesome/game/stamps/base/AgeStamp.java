package org.awesome.game.stamps.base;

import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

public abstract class AgeStamp extends StampHandler {
    private final int days;

    protected AgeStamp(int days) {
        this.days = days;
    }

    @Override
    public void onJoinServer(StampEvent event) {
        if(event.age() >= days) {
            award(event);
        }
    }
}
