package org.awesome.game.cardjitsu;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class CardData {
    public static final int STARTER_DECK = 821;
    public static final int FIRE_DECK = 8006;
    public static final int WATER_DECK = 8010;
    public static final int AMULET = 3032;
    public static final int NINJA_MASK = 104;

    private static final Map<Integer, Card> cards = new HashMap<>();
    private static final Map<Integer, List<int[]>> deckCards = new HashMap<>();

    static {
        JsonNode cardData = JsonUtil.readGameData("cards.json");
        for(JsonNode card : cardData.get("cards")) {
            int id = card.get("id").asInt();
            cards.put(id, new Card(id, card.get("element").asText(), card.get("color").asText(), card.get("value").asInt(), card.get("power").asInt()));
        }

        for(int deckId : List.of(STARTER_DECK, FIRE_DECK, WATER_DECK)) {
            deckCards.put(deckId, readDeck(cardData, deckId));
        }
    }

    private static List<int[]> readDeck(JsonNode cardData, int deckId) {
        List<int[]> deck = new ArrayList<>();
        for(JsonNode deckCard : cardData.get("starterDecks").path(String.valueOf(deckId))) {
            deck.add(new int[] { deckCard.get(0).asInt(), deckCard.get(1).asInt() });
        }

        return deck;
    }

    public static Card getCard(int id) {
        return cards.get(id);
    }

    public static List<Card> getAllCards() {
        return List.copyOf(cards.values());
    }

    public static List<int[]> getDeckCards(int deckId) {
        return deckCards.get(deckId);
    }
}
