package org.awesome.game.stamps.base;

import org.awesome.dto.Player;
import org.awesome.game.mascots.MascotManager;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

public abstract class MascotStamp extends StampHandler {
    @Override
    public void onJoinRoom(StampEvent event) {
        String mascot = MascotManager.getMascotByStamp(event.world(), getStampId());
        if(mascot == null || event.room() == null) {
            return;
        }

        if(!event.username().equalsIgnoreCase(mascot)) {
            if(isInRoom(event, mascot)) {
                award(event);
            }

            return;
        }

        for(Player player : event.room().getPlayersInRoom()) {
            if(!MascotManager.isMascot(event.world(), player.getUsername())) {
                award(event, player.getUsername());
            }
        }
    }

    private boolean isInRoom(StampEvent event, String mascot) {
        return event.room().getPlayerByUsername(mascot) != null;
    }
}
