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

        if(event.username().equalsIgnoreCase(mascot)) {
            awardRoom(event);
            return;
        }

        if(event.room().getPlayer(mascot) != null) {
            award(event);
        }
    }

    private void awardRoom(StampEvent event) {
        for(Player player : event.room().getPlayers()) {
            if(!MascotManager.isMascot(event.world(), player.getUsername())) {
                award(event, player.getUsername());
            }
        }
    }
}
