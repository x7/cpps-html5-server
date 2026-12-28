package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.base.OutfitDanceStamp;

import java.util.Set;

@RegisterStamp(id = 440)
public class SnowboarderStamp extends OutfitDanceStamp {
    public SnowboarderStamp() {
        super(Set.of(3083, 3084, 3085));
    }
}
