package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.Set;

@RegisterStamp(id = 332)
public class FoodFightStamp extends StampHandler {
    @Override
    public void onSnowball(StampEvent event, double x, double y) {
        if(event.inRoom(Set.of("BeachScene", "PizzaParlorScene", "CoffeeShopScene"))) {
            award(event);
        }
    }
}
