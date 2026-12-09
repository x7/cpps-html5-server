package org.awesome.game.stamps.base;

import org.awesome.dto.Player;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.List;

public abstract class DanceStamp extends StampHandler {
    private final int minDancers;

    protected DanceStamp(int minDancers) {
        this.minDancers = minDancers;
    }

    @Override
    public void onDance(StampEvent event) {
        if(!event.inRoom("DanceClubScene")) {
            return;
        }

        List<Player> dancers = event.room().getPlayersInRoom().stream().filter(this::isDancing).toList();
        if(dancers.size() < minDancers) {
            return;
        }

        for(Player player : dancers) {
            award(event, player.getUsername());
        }
    }
}
