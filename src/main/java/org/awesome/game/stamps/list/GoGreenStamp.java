package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.base.RoomCountStamp;

@RegisterStamp(id = 362, modern = false)
public class GoGreenStamp extends RoomCountStamp {
    public GoGreenStamp() {
        super(10);
    }

    @Override
    public void onSnowball(StampEvent event, double x, double y) {
        if(event.inRoom("RecyclingPlantScene") && x >= 184 && x <= 406 && y >= 96 && y <= 256) {
            addCount(event);
        }
    }
}
