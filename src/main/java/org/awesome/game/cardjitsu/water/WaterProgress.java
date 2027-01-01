package org.awesome.game.cardjitsu.water;

import org.awesome.game.cardjitsu.CardData;
import org.awesome.game.cardjitsu.CardStamps;
import org.awesome.game.cardjitsu.SuitProgress;
import org.awesome.game.world.GameWorld;

import java.util.List;
import java.util.Map;

public class WaterProgress {
    private static final int WAVE_SANDALS = 6026;
    private static final int WATERFALL_COAT = 4121;
    private static final int TORRENT_MASK = 2025;
    private static final int HELMET_OF_OCEANS = 1087;
    private static final int WATERY_FALL = 274;
    private static final int TWO_CLOSE = 286;
    private static final int SKIPPING_STONES = 288;
    private static final int CLOSE_CALLS = 2;
    private static final int CLEARED_STONES = 28;
    private static final Map<Integer, List<Integer>> PLACE_EXPERIENCE_BY_PLAYERS = Map.of(
        2, List.of(48, 16),
        3, List.of(56, 40, 16),
        4, List.of(64, 48, 40, 0)
    );

    public static final SuitProgress PROGRESS = new SuitProgress(
        "water",
        CardData.WATER_DECK,
        List.of(0, 128, 512, 1536, 3584),
        List.of(WAVE_SANDALS, WATERFALL_COAT, TORRENT_MASK, HELMET_OF_OCEANS, CardData.AMULET),
        Map.of(2, 278, 4, 282, 5, 284),
        Map.of(1, 270, 100, 276)
    );

    public static void addExperience(GameWorld world, WaterPlayer player, int playerCount, boolean fell) {
        int experience = PLACE_EXPERIENCE_BY_PLAYERS.get(playerCount).get(player.place() - 1);

        PROGRESS.addExperience(world, player, fell ? experience * 5 / 8 : experience);
    }

    public static void giveStamps(GameWorld world, WaterPlayer player, boolean fell) {
        boolean won = player.place() == 1 && !fell;
        PROGRESS.giveStamps(world, player, won);
        if(fell) {
            CardStamps.give(world, player, WATERY_FALL);
        }

        if(won && player.closeCalls() >= CLOSE_CALLS) {
            CardStamps.give(world, player, TWO_CLOSE);
        }
    }

    public static void onStonesCleared(GameWorld world, WaterPlayer player) {
        if(player.clearedStones() >= CLEARED_STONES) {
            CardStamps.give(world, player, SKIPPING_STONES);
        }
    }
}
