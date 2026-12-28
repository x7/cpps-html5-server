package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.database.operations.PuffleOperations;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

@RegisterStamp(id = 21)
public class PuffleOwnerStamp extends StampHandler {
    @Override
    public void onJoinRoom(StampEvent event) {
        if(event.inOwnIgloo() && PuffleOperations.countPuffles(event.world().getSchema(), event.username()) > 15) {
            award(event);
        }
    }
}
