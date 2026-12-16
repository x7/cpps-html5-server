package org.awesome.game.cardjitsu.fire;

import org.awesome.database.operations.CardOperations;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.world.GameWorld;

import java.util.List;
import java.util.Map;

public class FireProgress {
    private static final int FIRE_SUIT_RANK = 4;
    private static final int EXPERIENCE_PER_PLACE = 3;
    private static final List<Integer> RANK_EXPERIENCE = List.of(0, 25, 75, 175, 325);
    private static final int FLAME_SANDALS = 6025;
    private static final int MAGMA_COAT = 4120;
    private static final int LAVA_MASK = 2013;
    private static final int FIERY_HELMET = 1086;
    private static final int AMULET = 3032;
    private static final List<Integer> RANK_ITEMS = List.of(FLAME_SANDALS, MAGMA_COAT, LAVA_MASK, FIERY_HELMET, AMULET);

    public static void onFinished(GameWorld world, FirePlayer player, int playerCount, boolean againstSensei) {
        int[] ninja = CardOperations.getFireNinja(world.getSchema(), player.userId());
        int rank = ninja[0];
        int experience = ninja[1];
        if(againstSensei) {
            beatSensei(world, player, rank, experience);
            return;
        }

        if(rank >= FIRE_SUIT_RANK) {
            return;
        }

        int newExperience = experience + getEarnedExperience(player.place(), playerCount);
        if(newExperience >= RANK_EXPERIENCE.get(rank + 1)) {
            rankUp(world, player, rank, newExperience);
            return;
        }

        CardOperations.setFireNinja(world.getSchema(), player.userId(), rank, newExperience);
    }

    public static int getPercent(int rank, int experience) {
        if(rank >= FIRE_SUIT_RANK) {
            return 0;
        }

        int rankStart = RANK_EXPERIENCE.get(rank);

        return (experience - rankStart) * 100 / (RANK_EXPERIENCE.get(rank + 1) - rankStart);
    }

    private static int getEarnedExperience(int place, int playerCount) {
        int winnerBonus = place == 1 ? 1 : 0;

        return (playerCount - place + 1 + winnerBonus) * EXPERIENCE_PER_PLACE;
    }

    private static void beatSensei(GameWorld world, FirePlayer player, int rank, int experience) {
        if(rank == FIRE_SUIT_RANK && player.place() == 1) {
            rankUp(world, player, rank, experience);
        }
    }

    private static void rankUp(GameWorld world, FirePlayer player, int rank, int experience) {
        CardOperations.setFireNinja(world.getSchema(), player.userId(), rank + 1, experience);
        CardJitsuManager.giveItem(world.getSchema(), player.userId(), RANK_ITEMS.get(rank));
        FireManager.send(world, player, Map.of("type", "award", "rank", rank + 1, "item", RANK_ITEMS.get(rank)));
    }
}
