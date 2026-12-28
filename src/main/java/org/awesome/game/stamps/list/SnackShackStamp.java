package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.dto.Player;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;
import org.awesome.game.world.GameWorld;

import java.util.Set;

@RegisterStamp(id = 184)
public class SnackShackStamp extends StampHandler {
    private static final Set<String> FOOD = Set.of(
        "coffee_cup", "pizza", "pink_icecream", "chocolate_icecream", "birthday_cake", "popcorn",
        "13", "24", "26", "27", "28", "29"
    );

    @Override
    public void onEmote(StampEvent event, String emote) {
        Player player = event.getPlayer();
        if(player != null && FOOD.contains(emote) && isInBooth(event, player)) {
            award(event);
        }
    }

    private boolean isInBooth(StampEvent event, Player player) {
        boolean old = event.world() == GameWorld.OLD;
        boolean oldStadium = old && event.inRoom("StadiumScene");
        if(!oldStadium && !event.inRoom("IceRinkScene")) {
            return false;
        }

        int counter = old && !oldStadium ? 197 : 240;

        return player.getX() >= 890 && player.getX() <= 1190 && player.getY() <= counter;
    }
}
