package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.base.TeamStamp;

import java.util.List;
import java.util.Set;

@RegisterStamp(id = 25)
public class SoccerTeamStamp extends TeamStamp {
    public SoccerTeamStamp() {
        super(5, List.of(
            Set.of(775, 10775),
            Set.of(778, 10778),
            Set.of(4088),
            Set.of(4091),
            Set.of(4346),
            Set.of(4347),
            Set.of(4348),
            Set.of(4349),
            Set.of(4350)
        ));
    }
}
