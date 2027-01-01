package org.awesome.game.redemption;

import org.awesome.database.operations.InventoryOperations;
import org.awesome.dto.GoldenReward;
import org.awesome.game.cardjitsu.Card;
import org.awesome.game.cardjitsu.CardData;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.cardjitsu.CardJitsuProgress;
import org.awesome.game.cardjitsu.fire.FireProgress;
import org.awesome.game.cardjitsu.snow.SnowProgress;
import org.awesome.game.cardjitsu.water.WaterProgress;
import org.awesome.game.world.GameWorld;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Stream;

public class GoldenCode {
    private static final String CARDS = "cards";
    private static final String SNOW = "snow";
    private static final int NORMAL_CARDS = 3;
    private static final int POWER_CARDS = 3;
    private static final int BONUS_POWER_CARDS = 1;

    private static final Map<String, GoldenPath> paths = Map.of(
        "ninja", CardJitsuProgress.PATH,
        "fire", FireProgress.PROGRESS,
        "water", WaterProgress.PROGRESS,
        SNOW, SnowProgress.PATH
    );

    public static Map<String, Object> open(GameWorld world, int userId) {
        Map<String, Integer> ranks = new HashMap<>();
        paths.forEach((name, path) -> {
            if(isOpen(world, userId, name)) {
                ranks.put(name, path.getRank(world.getSchema(), userId));
            }
        });

        return Map.of("ranks", ranks);
    }

    private static boolean isOpen(GameWorld world, int userId, String name) {
        // old never had Card-Jitsu Snow
        if(!paths.containsKey(name) || world == GameWorld.OLD && name.equals(SNOW)) {
            return false;
        }

        return paths.get(name).canRankUp(world.getSchema(), userId);
    }

    public static GoldenReward pickReward(GameWorld world, int userId, String choice) {
        String schema = world.getSchema();
        if(choice.equals(CARDS)) {
            return new GoldenReward(choice, dealCards(schema, userId, POWER_CARDS), 0, 0, "");
        }

        if(!isOpen(world, userId, choice)) {
            return null;
        }

        GoldenPath path = paths.get(choice);
        int rank = path.getRank(schema, userId) + 1;
        int item = path.getRankItem(rank);
        String itemName = item == 0 ? "" : InventoryOperations.getItem(schema, item).name();

        return new GoldenReward(choice, dealCards(schema, userId, BONUS_POWER_CARDS), rank, item, itemName);
    }

    public static void reachRank(String schema, int userId, GoldenReward reward) {
        if(!reward.choice().equals(CARDS)) {
            paths.get(reward.choice()).reachRank(schema, userId, reward.rank());
        }
    }

    private static List<Integer> dealCards(String schema, int userId, int powerCards) {
        Set<Integer> owned = CardJitsuManager.getOrGiveCards(schema, userId).keySet();

        return Stream.concat(drawCards(owned, true, powerCards), drawCards(owned, false, NORMAL_CARDS)).toList();
    }

    // new cards first, doubles once they have them all
    private static Stream<Integer> drawCards(Set<Integer> owned, boolean power, int amount) {
        List<Integer> deck = new ArrayList<>(CardData.getAllCards().stream()
            .filter(card -> card.power() > 0 == power)
            .map(Card::id)
            .toList());
        Collections.shuffle(deck);
        deck.sort(Comparator.comparing(owned::contains));

        return deck.stream().limit(amount);
    }
}
