package org.awesome.game.cardjitsu.water;

import org.awesome.game.cardjitsu.SuitProgress;
import org.awesome.game.world.GameWorld;

import java.util.List;
import java.util.Map;

public class WaterProgress {
    private static final int WAVE_SANDALS = 6026;
    private static final int WATERFALL_COAT = 4121;
    private static final int TORRENT_MASK = 2025;
    private static final int HELMET_OF_OCEANS = 1087;
    private static final int AMULET = 3032;
    private static final Map<Integer, List<Integer>> PLACE_EXPERIENCE_BY_PLAYERS = Map.of(
        2, List.of(48, 16),
        3, List.of(56, 40, 16),
        4, List.of(64, 48, 40, 0)
    );

    public static final SuitProgress PROGRESS = new SuitProgress(
        "water",
        List.of(0, 128, 512, 1536, 3584),
        List.of(WAVE_SANDALS, WATERFALL_COAT, TORRENT_MASK, HELMET_OF_OCEANS, AMULET)
    );

    public static void onFinished(GameWorld world, WaterPlayer player, int playerCount, boolean fell) {
        int experience = PLACE_EXPERIENCE_BY_PLAYERS.get(playerCount).get(player.place() - 1);

        PROGRESS.addExperience(world, player, fell ? experience * 5 / 8 : experience);
    }
}
