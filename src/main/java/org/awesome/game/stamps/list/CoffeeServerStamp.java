package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.base.ServeStamp;

import java.util.List;
import java.util.Set;

@RegisterStamp(id = 18)
public class CoffeeServerStamp extends ServeStamp {
    public CoffeeServerStamp() {
        super("CoffeeShopScene", List.of(Set.of(262, 10262)), Set.of("coffee_cup", "13"));
    }
}
