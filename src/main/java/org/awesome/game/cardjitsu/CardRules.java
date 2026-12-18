package org.awesome.game.cardjitsu;

import java.util.Arrays;
import java.util.List;
import java.util.Map;

public class CardRules {
    private static final Map<String, String> BEATS = Map.of("f", "s", "s", "w", "w", "f");
    private static final Map<Integer, String[]> ELEMENT_SWAPS = Map.of(16, new String[] { "w", "f" }, 17, new String[] { "s", "w" }, 18, new String[] { "f", "s" });
    private static final Map<Integer, String> DISCARD_ELEMENTS = Map.of(4, "s", 5, "w", 6, "f");
    private static final List<String> COLORS = List.of("r", "b", "g", "y", "o", "p");
    private static final int DISCARD_COLOR = 7;
    private static final int DISCARD_EVERY_COLOR = 19;

    public static boolean beats(String element, String otherElement) {
        return otherElement.equals(BEATS.get(element));
    }

    public static boolean swapsElements(int power) {
        return ELEMENT_SWAPS.containsKey(power);
    }

    public static String[] getElements(Card[] cards) {
        String[] elements = { cards[0].element(), cards[1].element() };
        for(Card card : cards) {
            String[] swap = ELEMENT_SWAPS.get(card.power());
            if(swap != null) {
                Arrays.asList(elements).replaceAll(element -> element.equals(swap[0]) ? swap[1] : element);
            }
        }

        return elements;
    }

    public static int findWinner(String[] elements, int[] values, boolean lowestWins) {
        if(beats(elements[0], elements[1])) {
            return 0;
        }

        if(beats(elements[1], elements[0])) {
            return 1;
        }

        if(values[0] == values[1]) {
            return -1;
        }

        boolean firstIsHigher = values[0] > values[1];

        return firstIsHigher != lowestWins ? 0 : 1;
    }

    public static List<Integer> discard(List<DealtCard> wonCards, int power) {
        String element = DISCARD_ELEMENTS.get(power);
        String color = getColor(power - DISCARD_COLOR);
        String everyColor = getColor(power - DISCARD_EVERY_COLOR);
        if(element == null && color == null && everyColor == null) {
            return null;
        }

        List<DealtCard> removedCards = wonCards.stream()
            .filter(card -> card.card().element().equals(element) || card.card().color().equals(color) || card.card().color().equals(everyColor))
            .limit(everyColor == null ? 1 : wonCards.size())
            .toList();
        wonCards.removeAll(removedCards);

        return removedCards.stream().map(DealtCard::id).toList();
    }

    private static String getColor(int index) {
        return index >= 0 && index < COLORS.size() ? COLORS.get(index) : null;
    }

    public static List<Integer> findWinningSet(List<DealtCard> wonCards) {
        for(int first = 0; first < wonCards.size(); first++) {
            for(int second = first + 1; second < wonCards.size(); second++) {
                List<Integer> winningSet = completeSet(wonCards, first, second);
                if(winningSet != null) {
                    return winningSet;
                }
            }
        }

        return null;
    }

    private static List<Integer> completeSet(List<DealtCard> wonCards, int first, int second) {
        for(int third = second + 1; third < wonCards.size(); third++) {
            List<DealtCard> cards = List.of(wonCards.get(first), wonCards.get(second), wonCards.get(third));
            long colors = cards.stream().map(card -> card.card().color()).distinct().count();
            long elements = cards.stream().map(card -> card.card().element()).distinct().count();
            if(colors == 3 && elements != 2) {
                return cards.stream().map(DealtCard::id).toList();
            }
        }

        return null;
    }
}
