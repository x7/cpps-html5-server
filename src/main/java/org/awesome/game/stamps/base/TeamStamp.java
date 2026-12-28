package org.awesome.game.stamps.base;

import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.List;
import java.util.Set;

public abstract class TeamStamp extends StampHandler {
    private final int needed;
    private final List<Set<Integer>> uniforms;

    protected TeamStamp(int needed, List<Set<Integer>> uniforms) {
        this.needed = needed;
        this.uniforms = uniforms;
    }

    @Override
    public void onRoomUpdate(StampEvent event) {
        for(Set<Integer> uniform : uniforms) {
            awardCrowd(event, needed, player -> isWearing(player, uniform));
        }
    }
}
