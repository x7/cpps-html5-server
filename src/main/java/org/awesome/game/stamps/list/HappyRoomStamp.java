package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.Set;

@RegisterStamp(id = 182)
public class HappyRoomStamp extends StampHandler {
    private static final Set<String> SMILES = Set.of("happy_face", "smile_face", "1", "2");
    private static final Set<String> ROOMS = Set.of(
        "TownScene", "DanceClubScene", "ClothesShopScene", "GiftShopScene", "PlazaScene", "PizzaParlorScene",
        "BeachScene", "DocksScene", "SnowFortsScene", "ForestScene", "CoveScene"
    );

    @Override
    public void onRoomUpdate(StampEvent event) {
        if(event.inRoom(ROOMS)) {
            awardCrowd(event, 10, player -> SMILES.contains(player.getEmote()));
        }
    }
}
