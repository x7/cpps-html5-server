package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.base.TeamStamp;

import java.util.List;
import java.util.Set;

@RegisterStamp(id = 364)
public class TreeMobStamp extends TeamStamp {
    public TreeMobStamp() {
        super(10, List.of(Set.of(4147, 14147, 24238)));
    }
}
