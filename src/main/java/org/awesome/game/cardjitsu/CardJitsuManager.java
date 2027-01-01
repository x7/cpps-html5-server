package org.awesome.game.cardjitsu;

import org.awesome.database.operations.CardOperations;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ItemData;
import org.awesome.dto.ItemType;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.items.ItemWhitelist;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.Messenger;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class CardJitsuManager {
    public static final String SENSEI_NAME = "Sensei";
    public static final int SENSEI_COLOR = 14;
    private static final int SENSEI_RANK = 10;

    private static final Map<String, CardGame> games = new HashMap<>();

    public static synchronized void createGame(GameWorld world, List<Player> players) {
        addGame(world, new CardGame(world, createPlayer(world, players.get(0), 0), createPlayer(world, players.get(1), 1)));
    }

    public static synchronized void createSenseiGame(GameWorld world, Player player) {
        CardPlayer sensei = new CardPlayer(SENSEI_NAME, SENSEI_NAME, -1, 0, SENSEI_COLOR, SENSEI_RANK, CardData.getAllCards());
        sensei.setReady();
        addGame(world, new CardGame(world, sensei, createPlayer(world, player, 1)));
    }

    private static CardPlayer createPlayer(GameWorld world, Player player, int seat) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), player.getUsername());
        int rank = CardOperations.getNinja(world.getSchema(), penguin.getId())[0];

        return new CardPlayer(player.getUsername(), player.getDisplayName(), penguin.getId(), seat, player.getColor(), rank, getDeck(world.getSchema(), penguin.getId()));
    }

    private static void addGame(GameWorld world, CardGame game) {
        for(CardPlayer player : game.players()) {
            if(!player.isBot()) {
                games.put(world.getUser(player.username()), game);
            }
        }
    }

    public static void send(GameWorld world, CardPlayer player, Map<String, Object> message) {
        send(world, player, "card_jitsu", message);
    }

    public static void send(GameWorld world, CardPlayer player, String packetType, Map<String, Object> message) {
        if(!player.isBot() && !player.hasLeft()) {
            Messenger.sendToPlayer(world, player.username(), packetType, message);
        }
    }

    public static synchronized boolean isPlaying(GameWorld world, String username) {
        return games.containsKey(world.getUser(username));
    }

    public static List<Card> getDeck(String schema, int userId) {
        List<Card> deck = new ArrayList<>();
        for(Map.Entry<Integer, Integer> ownedCard : getOrGiveCards(schema, userId).entrySet()) {
            Card card = CardData.getCard(ownedCard.getKey());
            if(card != null) {
                deck.addAll(Collections.nCopies(ownedCard.getValue(), card));
            }
        }

        return deck;
    }

    public static Map<Integer, Integer> getOrGiveCards(String schema, int userId) {
        Map<Integer, Integer> ownedCards = CardOperations.getCards(schema, userId);
        if(!ownedCards.isEmpty()) {
            return ownedCards;
        }

        giveDeck(schema, userId, CardData.STARTER_DECK);

        return CardOperations.getCards(schema, userId);
    }

    public static void giveBoosterDeck(String schema, int userId, int deckId) {
        getOrGiveCards(schema, userId);
        giveItem(schema, userId, CardData.AMULET);
        if(!InventoryOperations.hasItem(schema, userId, deckId, ItemType.AWARD.getId())) {
            giveDeck(schema, userId, deckId);
        }
    }

    public static void giveDeck(String schema, int userId, int deckId) {
        List<int[]> cards = CardData.getDeckCards(deckId).stream()
            .filter(card -> ItemWhitelist.canEarn(schema, ItemWhitelist.CARDS, card[0]))
            .toList();
        CardOperations.addCards(schema, userId, cards);
        giveItem(schema, userId, deckId);
    }

    public static void giveItem(String schema, int userId, int itemId) {
        ItemData item = InventoryOperations.getItem(schema, itemId);
        if(item != null && ItemWhitelist.canEarn(schema, ItemWhitelist.ITEMS, itemId)) {
            InventoryOperations.addItem(schema, userId, item.id(), item.type());
        }
    }

    public static synchronized void ready(GameWorld world, String username) {
        CardGame game = games.get(world.getUser(username));
        if(game != null) {
            game.ready(game.getPlayer(username));
        }
    }

    public static synchronized String findProblem(GameWorld world, String username, String instruction) {
        CardGame game = games.get(world.getUser(username));

        return game == null ? null : game.findProblem(game.getPlayer(username), instruction);
    }

    public static synchronized void move(GameWorld world, String username, String instruction, int value) {
        CardGame game = games.get(world.getUser(username));
        if(game == null || findProblem(world, username, instruction) != null) {
            return;
        }

        CardPlayer player = game.getPlayer(username);
        switch(instruction) {
            case "deal" -> game.deal(player, value);
            case "pick" -> game.pick(player, value);
            case "death" -> game.suddenDeath(player);
        }
    }

    public static synchronized void leave(GameWorld world, String username) {
        CardGame game = games.remove(world.getUser(username));
        if(game != null) {
            CardPlayer player = game.getPlayer(username);
            game.leave(player);
            CardStamps.showNewStamps(world, player, CardStamps.CARD_GROUP);
        }
    }
}
