package org.awesome.game.cardjitsu;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class CardData {
    public static final int STARTER_DECK = 821;

    private static final Map<Integer, Card> cards = new HashMap<>();
    private static final List<int[]> starterCards = new ArrayList<>();

    static {
        JsonNode cardData = JsonUtil.readGameData("cards.json");
        for(JsonNode card : cardData.get("cards")) {
            int id = card.get("id").asInt();
            cards.put(id, new Card(id, card.get("element").asText(), card.get("color").asText(), card.get("value").asInt(), card.get("power").asInt()));
        }

        for(JsonNode starterCard : cardData.get("starterDecks").path(String.valueOf(STARTER_DECK))) {
            starterCards.add(new int[] { starterCard.get(0).asInt(), starterCard.get(1).asInt() });
        }
    }

    public static Card getCard(int id) {
        return cards.get(id);
    }

    public static List<Card> getAllCards() {
        return List.copyOf(cards.values());
    }

    public static List<int[]> getStarterCards() {
        return starterCards;
    }
}
