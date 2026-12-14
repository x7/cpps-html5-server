package org.awesome.game.cardjitsu;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class CardData {
    public static final int STARTER_DECK = 821;

    private static final Path cardsFile = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data", "cards.json");
    private static final Map<Integer, Card> cards = new HashMap<>();
    private static final Map<Integer, List<int[]>> starterDecks = new HashMap<>();

    static {
        JsonNode root = JsonUtil.readJsonFile(cardsFile);
        if(root == null) {
            System.out.println("Couldn't read cards.json, Card-Jitsu has no cards");
        }

        if(root != null) {
            load(root);
        }
    }

    private static void load(JsonNode root) {
        for(JsonNode node : root.get("cards")) {
            Card card = new Card(node.get("id").asInt(), node.get("element").asText(), node.get("color").asText(), node.get("value").asInt(), node.get("power").asInt());
            cards.put(card.id(), card);
        }

        for(Map.Entry<String, JsonNode> entry : root.get("starterDecks").properties()) {
            List<int[]> deck = new ArrayList<>();
            for(JsonNode pair : entry.getValue()) {
                deck.add(new int[] { pair.get(0).asInt(), pair.get(1).asInt() });
            }

            starterDecks.put(Integer.parseInt(entry.getKey()), deck);
        }
    }

    public static Card getCard(int id) {
        return cards.get(id);
    }

    public static List<Card> getAllCards() {
        return List.copyOf(cards.values());
    }

    public static List<int[]> getStarterDeck() {
        return starterDecks.getOrDefault(STARTER_DECK, List.of());
    }
}
