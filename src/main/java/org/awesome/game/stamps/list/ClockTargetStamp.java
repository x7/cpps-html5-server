package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.base.RoomCountStamp;

// TODO: old snow forts has no clock target yet, its clock sits somewhere else
@RegisterStamp(id = 13, old = false)
public class ClockTargetStamp extends RoomCountStamp {
    public ClockTargetStamp() {
        super(10);
    }

    @Override
    public void onSnowball(StampEvent event, double x, double y) {
        if(!event.inRoom("SnowFortsScene")) {
            return;
        }

        double distanceX = (x - 1301) / 18;
        double distanceY = (y - 150) / 22;
        if(distanceX * distanceX + distanceY * distanceY > 1) {
            resetCount(event.username());
            return;
        }

        addCount(event);
    }
}
