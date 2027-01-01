package org.awesome.game.cardjitsu;

import org.awesome.database.operations.CardOperations;
import org.awesome.game.redemption.GoldenPath;
import org.awesome.game.world.GameWorld;

import java.util.Map;

public class CardJitsuProgress {
    private static final int MAX_RANK = 9;
    private static final int WIN_EXPERIENCE = 5;
    private static final int LOSS_EXPERIENCE = 1;
    private static final int EXPERIENCE_PER_RANK = 5;
    private static final int FIRST_BELT = 4024;
    private static final int NINJA_RANK = 10;

    public static final GoldenPath PATH = new GoldenPath() {
        @Override
        public int getRank(String schema, int userId) {
            return CardOperations.getNinja(schema, userId)[0];
        }

        @Override
        public boolean canRankUp(String schema, int userId) {
            return getRank(schema, userId) < MAX_RANK;
        }

        @Override
        public int getRankItem(int rank) {
            return FIRST_BELT + rank;
        }

        @Override
        public void reachRank(String schema, int userId, int rank) {
            CardOperations.setNinja(schema, userId, rank, 0);
        }
    };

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
            award(world, player, NINJA_RANK, 0, CardData.NINJA_MASK);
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
        award(world, player, newRank, newRank >= MAX_RANK ? 0 : experience - neededExperience, PATH.getRankItem(newRank));
    }

    private static void award(GameWorld world, CardPlayer player, int rank, int experience, int itemId) {
        CardOperations.setNinja(world.getSchema(), player.userId(), rank, experience);
        CardJitsuManager.giveItem(world.getSchema(), player.userId(), itemId);
        CardJitsuManager.send(world, player, Map.of("type", "award", "rank", rank, "item", itemId));
    }
}
