package org.awesome.game.cardjitsu;

import org.awesome.database.operations.CardOperations;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.Messenger;

import java.util.List;
import java.util.Map;

public class CardStamps {
    public static final int CARD_GROUP = 38;
    public static final int FIRE_GROUP = 32;
    public static final int WATER_GROUP = 34;

    private static final int FLAWLESS_VICTORY = 238;
    private static final int ELEMENTAL_WIN = 242;
    private static final int ONE_ELEMENT = 244;
    private static final int SENSEI_CARD = 246;
    private static final int FULL_DOJO = 248;
    private static final int FULL_DOJO_CARDS = 9;
    private static final int SENSEI_CARD_ID = 256;
    private static final Map<Integer, Integer> RANK_STAMPS = Map.of(1, 230, 5, 232, 9, 234, 10, 236);
    private static final Map<Integer, Integer> WIN_STAMPS = Map.of(25, 240);

    public static void give(GameWorld world, CardPlayer player, int stampId) {
        if(!player.isBot() && world.getStampManager().giveStamp(world, player.username(), stampId)) {
            player.newStamps().add(stampId);
        }
    }

    public static void showNewStamps(GameWorld world, CardPlayer player, int stampGroup) {
        if(player.newStamps().isEmpty()) {
            return;
        }

        Map<String, Object> stampData = MinigameManager.createStampData(world, player.userId(), stampGroup, player.newStamps());
        stampData.put("stampGroup", stampGroup);
        Messenger.sendToPlayer(world, player.username(), "card_stamps", stampData);
    }

    public static void giveReached(GameWorld world, CardPlayer player, int amount, Map<Integer, Integer> stamps) {
        for(Map.Entry<Integer, Integer> stamp : stamps.entrySet()) {
            if(amount >= stamp.getKey()) {
                give(world, player, stamp.getValue());
            }
        }
    }

    public static void onCardsShown(GameWorld world, CardPlayer[] players, Card[] cards) {
        for(Card card : cards) {
            if(card.id() == SENSEI_CARD_ID) {
                give(world, players[0], SENSEI_CARD);
                give(world, players[1], SENSEI_CARD);
            }
        }
    }

    public static void onWin(GameWorld world, CardPlayer winner, CardPlayer loser, List<Integer> winningCards) {
        if(winner.isBot()) {
            return;
        }

        if(loser.scoredCards() == 0) {
            give(world, winner, FLAWLESS_VICTORY);
        }

        if(winner.scoredCards() >= FULL_DOJO_CARDS) {
            give(world, winner, FULL_DOJO);
        }

        if(!winningCards.isEmpty()) {
            give(world, winner, isOneElement(winner, winningCards) ? ONE_ELEMENT : ELEMENTAL_WIN);
        }

        giveReached(world, winner, CardOperations.addWin(world.getSchema(), winner.userId(), "wins"), WIN_STAMPS);
    }

    private static boolean isOneElement(CardPlayer winner, List<Integer> winningCards) {
        return winner.wonCards().stream()
            .filter(card -> winningCards.contains(card.id()))
            .map(card -> card.card().element())
            .distinct()
            .count() == 1;
    }

    public static void onRank(GameWorld world, CardPlayer player) {
        giveReached(world, player, CardOperations.getNinja(world.getSchema(), player.userId())[0], RANK_STAMPS);
    }
}
