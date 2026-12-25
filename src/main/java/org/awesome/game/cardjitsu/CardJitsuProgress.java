package org.awesome.game.cardjitsu;

import org.awesome.database.operations.CardOperations;
import org.awesome.game.world.GameWorld;

import java.util.Map;

public class CardJitsuProgress {
    private static final int MAX_RANK = 9;
    private static final int WIN_EXPERIENCE = 5;
    private static final int LOSS_EXPERIENCE = 1;
    private static final int EXPERIENCE_PER_RANK = 5;
    private static final int FIRST_BELT = 4024;
    private static final int NINJA_RANK = 10;
    private static final int NINJA_MASK = 104;

    public static void onGameOver(GameWorld world, CardPlayer[] players, int winner) {
        boolean beatSensei = players[0].isBot() && winner == players[1].seat();
        if(beatSensei) {
            becomeNinja(world, players[1]);
            CardStamps.onRank(world, players[1]);
            return;
        }

        for(CardPlayer player : players) {
            if(!player.isBot()) {
                addExperience(world, player, player.seat() == winner ? WIN_EXPERIENCE : LOSS_EXPERIENCE);
                CardStamps.onRank(world, player);
            }
        }
    }

    public static int getPercent(int rank, int experience) {
        if(rank >= MAX_RANK) {
            return 0;
        }

        return Math.min(100, experience * 100 / getNeededExperience(rank));
    }

    private static int getNeededExperience(int rank) {
        return (rank + 1) * EXPERIENCE_PER_RANK;
    }

    private static void becomeNinja(GameWorld world, CardPlayer player) {
        if(CardOperations.getNinja(world.getSchema(), player.userId())[0] == MAX_RANK) {
            award(world, player, NINJA_RANK, 0, NINJA_MASK);
        }
    }

    private static void addExperience(GameWorld world, CardPlayer player, int earnedExperience) {
        int[] ninja = CardOperations.getNinja(world.getSchema(), player.userId());
        int rank = ninja[0];
        if(rank >= MAX_RANK) {
            return;
        }

        int experience = ninja[1] + earnedExperience;
        int neededExperience = getNeededExperience(rank);
        if(experience < neededExperience) {
            CardOperations.setNinja(world.getSchema(), player.userId(), rank, experience);
            return;
        }

        int newRank = rank + 1;
        award(world, player, newRank, newRank >= MAX_RANK ? 0 : experience - neededExperience, FIRST_BELT + newRank);
    }

    private static void award(GameWorld world, CardPlayer player, int rank, int experience, int itemId) {
        CardOperations.setNinja(world.getSchema(), player.userId(), rank, experience);
        CardJitsuManager.giveItem(world.getSchema(), player.userId(), itemId);
        CardJitsuManager.send(world, player, Map.of("type", "award", "rank", rank, "item", itemId));
    }
}
