package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.cardjitsu.NinjaGems;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.Set;

@RegisterStamp(id = 488, old = false)
public class ThreeGemsStamp extends StampHandler {
    private static final Set<String> DOJO_ROOMS = Set.of("DojoScene", "FireDojoScene", "WaterDojoScene", "SnowDojoScene", "DojoCourtYardScene");

    @Override
    public void onJoinRoom(StampEvent event) {
        if(!event.inRoom(DOJO_ROOMS)) {
            return;
        }

        String schema = event.world().getSchema();
        PenguinData penguin = PenguinOperations.getPenguinByUsername(schema, event.username());
        if(penguin != null && NinjaGems.getGems(schema, penguin.getId()).size() == 3) {
            award(event);
        }
    }
}
