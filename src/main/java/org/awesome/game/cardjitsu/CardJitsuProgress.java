package org.awesome.game.cardjitsu;

import org.awesome.database.operations.CardOperations;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.dto.ItemData;

import java.util.Map;

public class CardJitsuProgress {
    private static final int MAX_RANK = 9;
    private static final int WIN_EXP = 5;
    private static final int LOSS_EXP = 1;
    private static final int EXP_PER_RANK = 5;
    private static final int FIRST_BELT = 4024;
    private static final int NINJA_RANK = 10;
    private static final int NINJA_MASK = 104;

    public static void onGameOver(String schema, CardPlayer[] players, int winseat, CardGame.Sender sender) {
        if(players[0].isBot()) {
            onSenseiOver(schema, players[1], players[1].seat() == winseat, sender);
            return;
        }

        for(CardPlayer player : players) {
            addProgress(schema, player, player.seat() == winseat, sender);
        }
    }

    public static int toPercent(int rank, int exp) {
        if(rank >= MAX_RANK) {
            return 0;
        }

        return Math.min(100, exp * 100 / expToNextRank(rank));
    }

    private static int expToNextRank(int rank) {
        return (rank + 1) * EXP_PER_RANK;
    }

    private static void onSenseiOver(String schema, CardPlayer player, boolean won, CardGame.Sender sender) {
        if(!won) {
            addProgress(schema, player, false, sender);
            return;
        }

        if(CardOperations.getNinja(schema, player.userId())[0] != MAX_RANK) {
            return;
        }

        CardOperations.setNinja(schema, player.userId(), NINJA_RANK, 0);
        ItemData mask = InventoryOperations.getItem(schema, NINJA_MASK);
        if(mask != null) {
            CardOperations.addItem(schema, player.userId(), mask.id(), mask.type());
        }

        if(!player.hasLeft()) {
            sender.send(player, Map.of("type", "award", "rank", NINJA_RANK, "item", NINJA_MASK));
        }
    }

    private static void addProgress(String schema, CardPlayer player, boolean won, CardGame.Sender sender) {
        int[] ninja = CardOperations.getNinja(schema, player.userId());
        int rank = ninja[0];
        if(rank >= MAX_RANK) {
            return;
        }

        int exp = ninja[1] + (won ? WIN_EXP : LOSS_EXP);
        int needed = expToNextRank(rank);
        if(exp < needed) {
            CardOperations.setNinja(schema, player.userId(), rank, exp);
            return;
        }

        rank++;
        CardOperations.setNinja(schema, player.userId(), rank, rank >= MAX_RANK ? 0 : exp - needed);

        ItemData belt = InventoryOperations.getItem(schema, FIRST_BELT + rank);
        if(belt != null) {
            CardOperations.addItem(schema, player.userId(), belt.id(), belt.type());
        }

        if(!player.hasLeft()) {
            sender.send(player, Map.of("type", "award", "rank", rank, "item", FIRST_BELT + rank));
        }
    }
}
