package org.awesome.game.cardjitsu;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

public class CardPlayer {
    private final String username;
    private final String displayName;
    private final int userId;
    private final int seat;
    private final int color;
    private final int rank;
    private final List<Card> deck;
    private final Map<Integer, DealtCard> hand = new LinkedHashMap<>();
    private final List<DealtCard> wonCards = new ArrayList<>();
    private final List<Integer> newStamps = new ArrayList<>();
    private DealtCard pickedCard;
    private int scoredCards;
    private boolean ready;
    private boolean left;

    public CardPlayer(String username, String displayName, int userId, int seat, int color, int rank, List<Card> deck) {
        this.username = username;
        this.displayName = displayName;
        this.userId = userId;
        this.seat = seat;
        this.color = color;
        this.rank = rank;
        this.deck = new ArrayList<>(deck);
    }

    public String username() {
        return username;
    }

    public String displayName() {
        return displayName;
    }

    public int userId() {
        return userId;
    }

    public boolean isBot() {
        return userId < 0;
    }

    public int seat() {
        return seat;
    }

    public int rank() {
        return rank;
    }

    public Map<Integer, DealtCard> hand() {
        return hand;
    }

    public List<DealtCard> wonCards() {
        return wonCards;
    }

    public void scoreCard(DealtCard card) {
        wonCards.add(card);
        scoredCards++;
    }

    public int scoredCards() {
        return scoredCards;
    }

    public List<Integer> newStamps() {
        return newStamps;
    }

    public DealtCard pickedCard() {
        return pickedCard;
    }

    public boolean isReady() {
        return ready;
    }

    public void setReady() {
        ready = true;
    }

    public boolean hasLeft() {
        return left;
    }

    public void setLeft() {
        left = true;
    }

    public Card drawCard() {
        return deck.isEmpty() ? null : deck.remove(ThreadLocalRandom.current().nextInt(deck.size()));
    }

    public void pickCard(int id) {
        pickedCard = hand.remove(id);
    }

    public DealtCard takePickedCard() {
        DealtCard card = pickedCard;
        pickedCard = null;
        deck.add(card.card());

        return card;
    }

    public Map<String, Object> toMap() {
        return Map.of("seat", seat, "name", displayName, "color", color, "rank", rank);
    }
}
