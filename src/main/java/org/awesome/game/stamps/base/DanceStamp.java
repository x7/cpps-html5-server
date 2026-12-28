package org.awesome.game.stamps.base;

import org.awesome.dto.Player;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

public abstract class DanceStamp extends StampHandler {
    private final int minDancers;

    protected DanceStamp(int minDancers) {
        this.minDancers = minDancers;
    }

    @Override
    public void onRoomUpdate(StampEvent event) {
        if(event.inRoom("DanceClubScene")) {
            awardCrowd(event, minDancers, Player::isDancing);
        }
    }
}
