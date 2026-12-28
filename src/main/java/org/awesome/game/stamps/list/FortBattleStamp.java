package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

@RegisterStamp(id = 27)
public class FortBattleStamp extends StampHandler {
    @Override
    public void onRoomUpdate(StampEvent event) {
        if(!event.inRoom("SnowFortsScene")) {
            return;
        }

        int color = event.getPlayer().getColor();
        awardCrowd(event, 5, player -> player.hasThrownSnowball() && player.getColor() == color);
    }
}
