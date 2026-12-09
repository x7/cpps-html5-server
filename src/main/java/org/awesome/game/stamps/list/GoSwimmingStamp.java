package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.base.OutfitDanceStamp;

import java.util.Set;

@RegisterStamp(id = 12)
public class GoSwimmingStamp extends OutfitDanceStamp {
    public GoSwimmingStamp() {
        super(Set.of("CoveScene", "BeachScene", "DocksScene", "CaveScene"), Set.of(274, 292, 4257));
    }
}
