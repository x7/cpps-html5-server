package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.List;
import java.util.Set;

@RegisterStamp(id = 26)
public class BergDrillStamp extends StampHandler {
    private static final Set<Integer> HARD_HATS = Set.of(403, 429, 674, 10403, 1133, 10429);

    @Override
    public void onRoomUpdate(StampEvent event) {
        if(event.inRoom("IceBergScene")) {
            awardCrowd(event, 30, player -> player.isDancing() && isWearingOnly(player, List.of(HARD_HATS)));
        }
    }
}
