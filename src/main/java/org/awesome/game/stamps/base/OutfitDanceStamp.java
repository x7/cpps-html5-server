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

    @Override
    public void onDance(StampEvent event) {
        Player player = event.getPlayer();
        if(player == null || !event.inRoom(rooms)) {
            return;
        }

        if(player.isDancing() && isWearingOnly(player, List.of(items))) {
            award(event);
        }
    }
}
