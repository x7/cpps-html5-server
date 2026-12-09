package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.base.OutfitDanceStamp;

import java.util.Set;

@RegisterStamp(id = 11)
public class SnapshotStamp extends OutfitDanceStamp {
    public SnapshotStamp() {
        super(Set.of("SkiHillScene"), Set.of(195, 3121, 3157, 3158, 3198, 5054, 10195));
    }
}
