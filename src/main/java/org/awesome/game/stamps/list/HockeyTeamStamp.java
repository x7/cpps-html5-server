package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.base.TeamStamp;

import java.util.List;
import java.util.Set;

@RegisterStamp(id = 29)
public class HockeyTeamStamp extends TeamStamp {
    public HockeyTeamStamp() {
        super(5, List.of(Set.of(277, 278, 4143, 10277, 14143, 14204, 4204, 4474, 4475, 4476, 4477, 4478, 4479, 4480, 4481)));
    }
}
