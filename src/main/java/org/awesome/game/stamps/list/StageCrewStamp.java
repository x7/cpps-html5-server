package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

@RegisterStamp(id = 9, modern = false)
public class StageCrewStamp extends StampHandler {
    @Override
    public void onClaim(StampEvent event) {
        if(event.inRoom("StageScene")) {
            award(event);
        }
    }
}
