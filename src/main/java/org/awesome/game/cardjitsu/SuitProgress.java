package org.awesome.game.cardjitsu;

import org.awesome.database.operations.CardOperations;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.dto.ItemType;
import org.awesome.game.redemption.GoldenPath;
import org.awesome.game.world.GameWorld;

import java.util.List;
import java.util.Map;

public class SuitProgress implements GoldenPath {
    public static final int FULL_SUIT_RANK = 4;

    private final String suit;
    private final int deckId;
    private final List<Integer> rankExperience;
    private final List<Integer> rankItems;
    private final Map<Integer, Integer> rankStamps;
    private final Map<Integer, Integer> winStamps;

    public SuitProgress(String suit, int deckId, List<Integer> rankExperience, List<Integer> rankItems, Map<Integer, Integer> rankStamps, Map<Integer, Integer> winStamps) {
        this.suit = suit;
        this.deckId = deckId;
        this.rankExperience = rankExperience;
        this.rankItems = rankItems;
        this.rankStamps = rankStamps;
        this.winStamps = winStamps;
    }

    @Override
    public int getRank(String schema, int userId) {
        return CardOperations.getSuitNinja(schema, userId, suit)[0];
    }

    @Override
    public boolean canRankUp(String schema, int userId) {
        return getRank(schema, userId) < FULL_SUIT_RANK && InventoryOperations.hasItem(schema, userId, deckId, ItemType.AWARD.getId());
    }

    @Override
    public int getRankItem(int rank) {
        return rankItems.get(rank - 1);
    }

    @Override
    public void reachRank(String schema, int userId, int rank) {
        CardOperations.setSuitNinja(schema, userId, suit, rank, rankExperience.get(rank));
    }

    public boolean isFinished(String schema, int userId) {
        return getRank(schema, userId) > FULL_SUIT_RANK;
    }

    public int getPercent(String schema, int userId) {
        int[] ninja = CardOperations.getSuitNinja(schema, userId, suit);
        int rank = ninja[0];
        if(rank >= FULL_SUIT_RANK) {
            return 0;
        }

        int rankStart = rankExperience.get(rank);

        return (ninja[1] - rankStart) * 100 / (rankExperience.get(rank + 1) - rankStart);
    }

    public void addExperience(GameWorld world, CardPlayer player, int earnedExperience) {
        int[] ninja = CardOperations.getSuitNinja(world.getSchema(), player.userId(), suit);
        int rank = ninja[0];
        if(rank >= FULL_SUIT_RANK) {
            return;
        }

        int experience = ninja[1] + earnedExperience;
        if(experience >= rankExperience.get(rank + 1)) {
            rankUp(world, player, rank, experience);
            return;
        }

        CardOperations.setSuitNinja(world.getSchema(), player.userId(), suit, rank, experience);
    }

    public void beatSensei(GameWorld world, CardPlayer player) {
        int[] ninja = CardOperations.getSuitNinja(world.getSchema(), player.userId(), suit);
        if(ninja[0] == FULL_SUIT_RANK) {
            rankUp(world, player, ninja[0], ninja[1]);
        }
    }

    public void giveStamps(GameWorld world, CardPlayer player, boolean won) {
        CardStamps.giveReached(world, player, getRank(world.getSchema(), player.userId()), rankStamps);
        if(won) {
            CardStamps.giveReached(world, player, CardOperations.addWin(world.getSchema(), player.userId(), suit + "_wins"), winStamps);
        }
    }

    private void rankUp(GameWorld world, CardPlayer player, int rank, int experience) {
        int itemId = getRankItem(rank + 1);
        CardOperations.setSuitNinja(world.getSchema(), player.userId(), suit, rank + 1, experience);
        CardJitsuManager.giveItem(world.getSchema(), player.userId(), itemId);
        CardJitsuManager.send(world, player, "card_" + suit, Map.of("type", "award", "rank", rank + 1, "item", itemId, "gems", NinjaGems.getGems(world.getSchema(), player.userId())));
    }
}
