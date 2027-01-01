package org.awesome.game.cardjitsu.fire;

import org.awesome.game.cardjitsu.CardData;
import org.awesome.game.cardjitsu.CardStamps;
import org.awesome.game.cardjitsu.SuitProgress;
import org.awesome.game.world.GameWorld;

import java.util.List;
import java.util.Map;

public class FireProgress {
    private static final int EXPERIENCE_PER_PLACE = 3;
    private static final int FLAME_SANDALS = 6025;
    private static final int MAGMA_COAT = 4120;
    private static final int LAVA_MASK = 2013;
    private static final int FIERY_HELMET = 1086;
    private static final int STRONG_DEFENCE = 260;
    private static final Map<Integer, Integer> ENERGY_STAMPS = Map.of(1, 254, 3, 266);

    public static final SuitProgress PROGRESS = new SuitProgress(
        "fire",
        CardData.FIRE_DECK,
        List.of(0, 25, 75, 175, 325),
        List.of(FLAME_SANDALS, MAGMA_COAT, LAVA_MASK, FIERY_HELMET, CardData.AMULET),
        Map.of(2, 256, 4, 262, 5, 264),
        Map.of(10, 252, 50, 268)
    );

    public static void onFinished(GameWorld world, FirePlayer player, int playerCount, boolean againstSensei) {
        boolean won = player.place() == 1;
        if(!againstSensei) {
            PROGRESS.addExperience(world, player, getEarnedExperience(player.place(), playerCount));
        }

        if(againstSensei && won) {
            PROGRESS.beatSensei(world, player);
        }

        PROGRESS.giveStamps(world, player, won);
        if(won && !player.hasLostEnergy()) {
            CardStamps.give(world, player, STRONG_DEFENCE);
        }
    }

    public static void onBattle(GameWorld world, FirePlayer player) {
        CardStamps.giveReached(world, player, player.wonEnergy(), ENERGY_STAMPS);
    }

    private static int getEarnedExperience(int place, int playerCount) {
        int winnerBonus = place == 1 ? 1 : 0;

        return (playerCount - place + 1 + winnerBonus) * EXPERIENCE_PER_PLACE;
    }
}
