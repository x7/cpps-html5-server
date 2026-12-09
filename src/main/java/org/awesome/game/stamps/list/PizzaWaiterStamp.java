package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.base.ServeStamp;

import java.util.List;
import java.util.Set;

@RegisterStamp(id = 19)
public class PizzaWaiterStamp extends ServeStamp {
    public PizzaWaiterStamp() {
        super("PizzaParlorScene", List.of(Set.of(424, 10424), Set.of(240, 263, 10263)), Set.of("pizza", "24"));
    }
}
