package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.dto.Player;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.Map;
import java.util.Set;

@RegisterStamp(id = 330)
public class PartyPuffleStamp extends StampHandler {
    private static final Map<String, Integer> PUFFLE_ROOMS = Map.of(
        "ForestScene", 0,
        "IceBergScene", 1,
        "CaveScene", 2,
        "BeaconScene", 3,
        "DanceClubScene", 4,
        "CoveScene", 5,
        "LightHouseScene", 6,
        "SkiHillScene", 7,
        "BoxDimensionScene", 8,
        "LoungeScene", 9
    );
    private static final int PUFFLE_HAND_ITEM = 750;

    @Override
    public void onRoomUpdate(StampEvent event) {
        Integer type = PUFFLE_ROOMS.get(event.room().getRoomName());
        if(type != null && isWalking(event.getPlayer(), type)) {
            award(event);
        }
    }

    private boolean isWalking(Player player, int type) {
        if(player.getPuffle() != null) {
            return player.getPuffle().get("type").equals(type);
        }

        return isWearing(player, Set.of(PUFFLE_HAND_ITEM + type));
    }
}
