package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.List;
import java.util.Set;

@RegisterStamp(id = 187)
public class MonsterMashStamp extends StampHandler {
    private static final List<List<Set<Integer>>> COSTUMES = List.of(
        List.of(Set.of(1185), Set.of(4270)),
        List.of(Set.of(1186), Set.of(4271)),
        List.of(Set.of(1187), Set.of(4272)),
        List.of(Set.of(1188), Set.of(4273)),
        List.of(Set.of(244, 10244, 246, 789, 10789)),
        List.of(Set.of(1306), Set.of(4428), Set.of(5123), Set.of(6084)),
        List.of(Set.of(4430), Set.of(6091), Set.of(1309), Set.of(3089)),
        List.of(Set.of(1305), Set.of(3088), Set.of(4427)),
        List.of(Set.of(4432), Set.of(6086), Set.of(5120)),
        List.of(Set.of(1307), Set.of(4435), Set.of(6089)),
        List.of(Set.of(4429), Set.of(6085)),
        List.of(Set.of(4431), Set.of(5119)),
        List.of(Set.of(4433, 4434, 3090, 6087, 6088, 6090)),
        List.of(Set.of(1013, 11013), Set.of(4016, 14016)),
        List.of(Set.of(666, 10666), Set.of(788, 10788)),
        List.of(Set.of(1093, 11093), Set.of(4128, 14128)),
        List.of(Set.of(1014, 11014), Set.of(4017, 14017)),
        List.of(Set.of(472, 10472), Set.of(227, 10227)),
        List.of(Set.of(1015, 11015), Set.of(4018, 14018))
    );

    @Override
    public void onRoomUpdate(StampEvent event) {
        if(COSTUMES.stream().anyMatch(costume -> isWearingAll(event.getPlayer(), costume))) {
            award(event);
        }
    }
}
