package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.base.TeamStamp;

import java.util.List;
import java.util.Set;

@RegisterStamp(id = 30)
public class NinjaMeetingStamp extends TeamStamp {
    public NinjaMeetingStamp() {
        super(10, List.of(Set.of(4033), Set.of(4034), Set.of(4075)));
    }

    @Override
    public void onRoomUpdate(StampEvent event) {
        if(event.inRoom(Set.of("DojoHideoutScene", "DojoScene"))) {
            super.onRoomUpdate(event);
        }
    }
}
