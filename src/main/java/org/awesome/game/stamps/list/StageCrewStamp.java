package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.dto.Player;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

@RegisterStamp(id = StageCrewStamp.ID, modern = false)
public class StageCrewStamp extends StampHandler {
    public static final int ID = 9;
    public static final int SWITCHES = 8;

    @Override
    public void onClaim(StampEvent event) {
        if(isEarned(event.getPlayer())) {
            award(event);
        }
    }

    public static boolean isEarned(Player player) {
        return player != null && player.getPressedSwitches().size() == SWITCHES;
    }
}
