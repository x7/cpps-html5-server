package org.awesome.game.stamps.base;

import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;
import org.awesome.game.world.RoomManager;

public abstract class IglooPartyStamp extends StampHandler {
    private final int guests;

    protected IglooPartyStamp(int guests) {
        this.guests = guests;
    }

    @Override
    public void onRoomUpdate(StampEvent event) {
        String roomName = event.room().getRoomName();
        if(!RoomManager.isIgloo(roomName) || event.room().getPlayers().size() < guests) {
            return;
        }

        String owner = RoomManager.getRoomOwner(roomName);
        if(event.room().getPlayer(owner) != null) {
            award(event, owner);
        }
    }
}
