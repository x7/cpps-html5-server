package org.awesome.game.stamps.base;

import org.awesome.dto.Player;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.List;
import java.util.Set;

public abstract class OutfitDanceStamp extends StampHandler {
    private final Set<String> rooms;
    private final Set<Integer> items;

    protected OutfitDanceStamp(Set<String> rooms, Set<Integer> items) {
        this.rooms = rooms;
        this.items = items;
    }

    protected OutfitDanceStamp(Set<Integer> items) {
        this(Set.of(), items);
    }

    @Override
    public void onRoomUpdate(StampEvent event) {
        if(!rooms.isEmpty() && !event.inRoom(rooms)) {
            return;
        }

        Player player = event.getPlayer();
        if(player.isDancing() && isWearingOnly(player, List.of(items))) {
            award(event);
        }
    }
}
