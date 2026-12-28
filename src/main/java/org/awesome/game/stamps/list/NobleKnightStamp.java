package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.dto.Player;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.List;
import java.util.Set;

@RegisterStamp(id = 360)
public class NobleKnightStamp extends StampHandler {
    private static final Set<Integer> SHIELDS = Set.of(723, 724, 725, 5028, 5058, 5097, 5099, 5098, 5100, 5095, 5146, 5147, 15058, 10724);
    private static final List<List<Set<Integer>>> ARMOR = List.of(
        List.of(Set.of(668, 10668), Set.of(794, 10794)),
        List.of(Set.of(1052), Set.of(4078)),
        List.of(Set.of(1146), Set.of(4219)),
        List.of(Set.of(1253), Set.of(4362)),
        List.of(Set.of(1398), Set.of(4578)),
        List.of(Set.of(4577))
    );

    @Override
    public void onRoomUpdate(StampEvent event) {
        Player player = event.getPlayer();
        if(isWearing(player, SHIELDS) && ARMOR.stream().anyMatch(armor -> isWearingAll(player, armor))) {
            award(event);
        }
    }
}
