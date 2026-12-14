package org.awesome.game.cardjitsu;

import org.awesome.database.operations.CardOperations;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ItemData;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.world.GameWorld;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.ArrayList;
import java.util.EnumMap;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class CardJitsuManager {
    private static final String QUEUE = "/queue/card_jitsu";
    public static final String SENSEI_NAME = "Sensei";
    public static final int SENSEI_COLOR = 14;
    private static final int SENSEI_RANK = 10;

    private static final Map<GameWorld, Map<String, CardGame>> games = new EnumMap<>(GameWorld.class);

    static {
        for(GameWorld world : GameWorld.values()) {
            games.put(world, new HashMap<>());
        }
    }

    public static synchronized void createGame(GameWorld world, List<Player> seated, SimpMessagingTemplate messagingTemplate) {
        String schema = world.getSchema();
        CardPlayer[] players = new CardPlayer[seated.size()];
        for(int seat = 0; seat < seated.size(); seat++) {
            players[seat] = cardPlayer(schema, seated.get(seat), seat);
        }

        addGame(world, new CardGame(players, schema, senderOf(world, messagingTemplate)));
    }

    public static synchronized void createSenseiGame(GameWorld world, Player player, SimpMessagingTemplate messagingTemplate) {
        String schema = world.getSchema();
        CardPlayer sensei = new CardPlayer(SENSEI_NAME, SENSEI_NAME, -1, 0, SENSEI_COLOR, SENSEI_RANK, CardData.getAllCards());
        sensei.setReady();

        CardPlayer[] players = { sensei, cardPlayer(schema, player, 1) };
        addGame(world, new CardGame(players, schema, senderOf(world, messagingTemplate)));
    }

    private static CardPlayer cardPlayer(String schema, Player player, int seat) {
        PenguinData data = PenguinOperations.getPenguinByUsername(schema, player.getUsername());
        int rank = CardOperations.getNinja(schema, data.getId())[0];

        return new CardPlayer(player.getUsername(), player.getDisplayName(), data.getId(), seat, player.getColor(), rank, getDeck(schema, data.getId()));
    }

    private static void addGame(GameWorld world, CardGame game) {
        for(CardPlayer player : game.players()) {
            if(!player.isBot()) {
                games.get(world).put(player.username(), game);
            }
        }
    }

    private static CardGame.Sender senderOf(GameWorld world, SimpMessagingTemplate messagingTemplate) {
        return (player, message) -> {
            if(!player.isBot()) {
                messagingTemplate.convertAndSendToUser(world.getUser(player.username()), QUEUE, message);
            }
        };
    }

    public static synchronized boolean isPlaying(GameWorld world, String username) {
        return games.get(world).containsKey(username);
    }

    public static List<Card> getDeck(String schema, int userId) {
        Map<Integer, Integer> owned = giveStarterDeck(schema, userId);
        List<Card> deck = new ArrayList<>();
        for(Map.Entry<Integer, Integer> entry : owned.entrySet()) {
            Card card = CardData.getCard(entry.getKey());
            for(int i = 0; card != null && i < entry.getValue(); i++) {
                deck.add(card);
            }
        }

        return deck;
    }

    public static Map<Integer, Integer> giveStarterDeck(String schema, int userId) {
        Map<Integer, Integer> owned = CardOperations.getCards(schema, userId);
        if(!owned.isEmpty()) {
            return owned;
        }

        CardOperations.addCards(schema, userId, CardData.getStarterDeck());
        ItemData deck = InventoryOperations.getItem(schema, CardData.STARTER_DECK);
        if(deck != null) {
            CardOperations.addItem(schema, userId, deck.id(), deck.type());
        }

        return CardOperations.getCards(schema, userId);
    }

    public static synchronized void ready(GameWorld world, String username) {
        CardGame game = games.get(world).get(username);
        if(game == null) {
            return;
        }

        game.ready(game.getPlayer(username));
    }

    public static synchronized void move(GameWorld world, String username, Map<String, Object> data) {
        CardGame game = games.get(world).get(username);
        if(game == null) {
            return;
        }

        CardPlayer player = game.getPlayer(username);
        int value = ((Number) data.getOrDefault("value", 0)).intValue();
        String instr = String.valueOf(data.get("instr"));
        if(instr.equals("deal")) {
            game.deal(player, value);
            return;
        }

        if(instr.equals("pick")) {
            game.pick(player, value);
            return;
        }

        if(instr.equals("death")) {
            game.suddenDeath(player);
        }
    }

    public static synchronized void leave(GameWorld world, String username) {
        CardGame game = games.get(world).remove(username);
        if(game == null) {
            return;
        }

        game.leave(game.getPlayer(username));
    }

    public static void onDisconnect(GameWorld world, String username) {
        leave(world, username);
    }
}
