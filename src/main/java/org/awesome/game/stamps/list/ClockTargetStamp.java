package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.base.RoomCountStamp;
import org.awesome.game.world.GameWorld;

@RegisterStamp(id = 13)
public class ClockTargetStamp extends RoomCountStamp {
    public ClockTargetStamp() {
        super(10);
    }

    @Override
    public void onSnowball(StampEvent event, double x, double y) {
        if(!event.inRoom("SnowFortsScene")) {
            return;
        }

        boolean old = event.world() == GameWorld.OLD;
        double distanceX = old ? (x - 1345) / 25 : (x - 1301) / 18;
        double distanceY = old ? (y - 154) / 30 : (y - 150) / 22;
        if(distanceX * distanceX + distanceY * distanceY > 1) {
            resetCount(event.username());
            return;
        }

        addCount(event);
    }
}
