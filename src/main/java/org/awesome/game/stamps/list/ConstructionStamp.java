package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.base.OutfitDanceStamp;

import java.util.Set;

@RegisterStamp(id = 189)
public class ConstructionStamp extends OutfitDanceStamp {
    public ConstructionStamp() {
        super(Set.of(342, 5069, 403, 10403, 429, 10429, 674, 1133, 11133));
    }

    @Override
    public void onRoomUpdate(StampEvent event) {
        if(event.room().isUnderConstruction()) {
            super.onRoomUpdate(event);
        }
    }
}
