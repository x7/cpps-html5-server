package org.awesome.game.cardjitsu.fire;

import org.awesome.game.cardjitsu.SuitProgress;
import org.awesome.game.world.GameWorld;

import java.util.List;

public class FireProgress {
    private static final int EXPERIENCE_PER_PLACE = 3;
    private static final int FLAME_SANDALS = 6025;
    private static final int MAGMA_COAT = 4120;
    private static final int LAVA_MASK = 2013;
    private static final int FIERY_HELMET = 1086;
    private static final int AMULET = 3032;

    public static final SuitProgress PROGRESS = new SuitProgress(
        "fire",
        List.of(0, 25, 75, 175, 325),
        List.of(FLAME_SANDALS, MAGMA_COAT, LAVA_MASK, FIERY_HELMET, AMULET)
    );

    public static void onFinished(GameWorld world, FirePlayer player, int playerCount, boolean againstSensei) {
        if(!againstSensei) {
            PROGRESS.addExperience(world, player, getEarnedExperience(player.place(), playerCount));
            return;
        }

        if(player.place() == 1) {
            PROGRESS.beatSensei(world, player);
        }
    }

    private static int getEarnedExperience(int place, int playerCount) {
        int winnerBonus = place == 1 ? 1 : 0;

        return (playerCount - place + 1 + winnerBonus) * EXPERIENCE_PER_PLACE;
    }
}
