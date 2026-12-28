package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.dto.Player;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.List;
import java.util.Set;
import java.util.stream.IntStream;

@RegisterStamp(id = 24)
public class PlayItLoudStamp extends StampHandler {
    private static final List<Set<Integer>> INSTRUMENTS = List.of(
        Set.of(233, 10233, 338, 10338, 731, 5036, 5063, 5064, 5101, 15143, 15036),
        Set.of(234, 343, 730, 5029, 5104),
        Set.of(729, 5067, 15017, 5066, 15066, 3014, 3081),
        Set.of(293),
        Set.of(5014, 5034),
        Set.of(180, 10180, 3080, 3048)
    );
    private static final Set<Integer> DRUMSTICKS = Set.of(335, 10335, 337, 5103, 340, 10340);
    private static final int DRUMS = 5;

    @Override
    public void onRoomUpdate(StampEvent event) {
        if(!event.inRoom("LightHouseScene")) {
            return;
        }

        boolean fullBand = IntStream.range(0, INSTRUMENTS.size())
            .allMatch(track -> event.room().getPlayers().stream().anyMatch(player -> isPlaying(player, track)));
        if(fullBand) {
            awardCrowd(event, 1, this::isInBand);
        }
    }

    private boolean isInBand(Player player) {
        return IntStream.range(0, INSTRUMENTS.size()).anyMatch(track -> isPlaying(player, track));
    }

    private boolean isPlaying(Player player, int track) {
        if(!player.isDancing()) {
            return false;
        }

        return isWearing(player, INSTRUMENTS.get(track)) || (track == DRUMS && isWearing(player, DRUMSTICKS) && isAtDrums(player));
    }

    private boolean isAtDrums(Player player) {
        return player.getX() >= 67 && player.getX() <= 280 && player.getY() >= 422 && player.getY() <= 528;
    }
}
