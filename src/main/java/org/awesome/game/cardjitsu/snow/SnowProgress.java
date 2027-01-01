package org.awesome.game.cardjitsu.snow;

import org.awesome.database.operations.CardOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.StampOperations;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.redemption.GoldenPath;
import org.awesome.game.world.GameWorld;

import java.util.List;
import java.util.Map;
import java.util.stream.IntStream;

public class SnowProgress {
    public static final String SUIT = "snow";
    private static final int MAX_RANK = 24;
    private static final int PRO_RANK = 13;
    private static final int STAMP_WINS = 3;
    private static final List<Integer> STAMPS = IntStream.rangeClosed(467, 487).boxed().toList();

    private static final int GLACIAL_SANDALS = 6163;
    private static final int COAT_OF_FROST = 4834;
    private static final int ICY_MASK = 2119;
    private static final int BLIZZARD_HELMET = 1581;
    private static final int BLACK_ICE_HEADBAND = 1582;
    private static final int FROZEN_ARMOR = 4835;
    private static final int ICE_CAP_CUFFS = 5223;
    private static final int BLACK_ICE_TRAINING_PLATES = 4836;
    private static final int THE_FLURRY = 1583;
    private static final int COLD_SNAP_SANDALS = 6164;
    private static final int SNOWSTORM_GI = 4837;
    private static final int STORM_CLOUD_BRACERS = 5224;
    private static final int SNOW_SHURIKEN = 5225;
    private static final int FIRE_NUNCHAKU = 5226;
    private static final int WATER_HAMMER = 5227;
    private static final int TUSKS_CLOAK = 3160;

    public static final GoldenPath PATH = new GoldenPath() {
        @Override
        public int getRank(String schema, int userId) {
            return CardOperations.getSuitNinja(schema, userId, SUIT)[0];
        }

        @Override
        public boolean canRankUp(String schema, int userId) {
            int[] progress = CardOperations.getSuitNinja(schema, userId, SUIT);
            boolean started = progress[0] + progress[1] > 0;

            return started && progress[0] < MAX_RANK;
        }

        @Override
        public int getRankItem(int rank) {
            return findRankItem(rank);
        }

        @Override
        public void reachRank(String schema, int userId, int rank) {
            CardOperations.setSuitNinja(schema, userId, SUIT, rank, 0);
        }
    };

    public static boolean canFightTusk(int rank) {
        return rank >= PRO_RANK;
    }

    public static boolean isFinished(String schema, int userId) {
        return CardOperations.getSuitNinja(schema, userId, SUIT)[0] >= MAX_RANK;
    }

    public static void giveCloak(GameWorld world, SnowPlayer player) {
        CardJitsuManager.giveItem(world.getSchema(), player.userId(), TUSKS_CLOAK);
    }

    private static int findRankItem(int rank) {
        return switch(rank) {
            case 2 -> GLACIAL_SANDALS;
            case 5 -> COAT_OF_FROST;
            case 8 -> ICY_MASK;
            case 11 -> BLIZZARD_HELMET;
            case 14 -> BLACK_ICE_HEADBAND;
            case 15 -> FROZEN_ARMOR;
            case 16 -> ICE_CAP_CUFFS;
            case 17 -> BLACK_ICE_TRAINING_PLATES;
            case 18 -> THE_FLURRY;
            case 19 -> COLD_SNAP_SANDALS;
            case 20 -> SNOWSTORM_GI;
            case 21 -> STORM_CLOUD_BRACERS;
            case 22 -> SNOW_SHURIKEN;
            case 23 -> FIRE_NUNCHAKU;
            case 24 -> WATER_HAMMER;
            default -> 0;
        };
    }

    private static int getRankExperience(int rank) {
        if(rank <= 2) {
            return 600;
        }

        if(rank <= 5) {
            return 1130;
        }

        if(rank <= 7) {
            return 1500;
        }

        return rank <= 10 ? 2000 : 3000;
    }

    public static Map<String, Object> pay(GameWorld world, SnowNinja ninja, SnowStamps snowStamps, boolean won, int coins, int experience) {
        String schema = world.getSchema();
        SnowPlayer player = ninja.player();
        int[] progress = CardOperations.getSuitNinja(schema, player.userId(), SUIT);
        int rank = progress[0];
        int percent = rank < MAX_RANK ? getNewPercent(progress, experience) : 100;
        int newRank = Math.min(MAX_RANK, rank + percent / 100);
        if(rank < MAX_RANK) {
            CardOperations.setSuitNinja(schema, player.userId(), SUIT, newRank, percent % 100);
            giveRankItems(schema, player.userId(), rank, newRank);
        }

        giveStamps(world, ninja, snowStamps, won, newRank);

        List<Integer> stamps = StampOperations.getStamps(schema, player.userId());
        boolean hasEveryStamp = stamps.containsAll(STAMPS);
        int earnedCoins = hasEveryStamp ? coins * 2 : coins;

        return Map.of(
            "coins", earnedCoins,
            "total", PenguinOperations.addCoins(schema, player.userId(), earnedCoins),
            "double", hasEveryStamp,
            "rank", rank + 1,
            "from", progress[1],
            "to", newRank < MAX_RANK ? percent : 100,
            "stamps", stamps.stream().filter(STAMPS::contains).toList(),
            "newStamps", player.earnedStamps()
        );
    }

    private static void giveStamps(GameWorld world, SnowNinja ninja, SnowStamps stamps, boolean won, int rank) {
        if(won && CardOperations.addWin(world.getSchema(), ninja.player().userId(), "snow_" + ninja.id() + "_wins") >= STAMP_WINS) {
            stamps.give(ninja, ninja.element().winStamp());
        }

        if(rank >= PRO_RANK) {
            stamps.give(ninja, SnowStamps.SNOW_PRO);
        }
    }

    private static int getNewPercent(int[] ninja, int experience) {
        double neededExperience = getRankExperience(ninja[0] + 1);
        double currentExperience = Math.round(ninja[1] / 100.0 * neededExperience);

        return (int) Math.round((currentExperience + experience) / neededExperience * 100);
    }

    private static void giveRankItems(String schema, int userId, int rank, int newRank) {
        for(int reached = rank + 1; reached <= newRank; reached++) {
            int itemId = findRankItem(reached);
            if(itemId != 0) {
                CardJitsuManager.giveItem(schema, userId, itemId);
            }
        }
    }
}
