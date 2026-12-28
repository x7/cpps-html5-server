package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.database.operations.IglooOperations;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.List;

@RegisterStamp(id = 23)
public class FullHouseStamp extends StampHandler {
    @Override
    public void onJoinRoom(StampEvent event) {
        onIglooUpdate(event);
    }

    @Override
    public void onIglooUpdate(StampEvent event) {
        if(!event.inOwnIgloo()) {
            return;
        }

        Object furniture = IglooOperations.getIgloo(event.world().getSchema(), event.username()).get(IglooOperations.FURNITURE);
        if(furniture instanceof List<?> items && items.size() >= 99) {
            award(event);
        }
    }
}
