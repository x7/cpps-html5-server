package org.awesome.game.cardjitsu.snow;

import org.awesome.game.cardjitsu.AnimationWatch;
import org.awesome.game.cardjitsu.Card;
import org.awesome.game.cardjitsu.CardPlayer;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class SnowPlayer extends CardPlayer {
    private static final int MAX_CARDS = 4;
    private static final int FULL_STAMINA = 10;
    private static final int STAMINA_PER_ACTION = 2;

    private final AnimationWatch animations = new AnimationWatch();
    private final SnowElement element;
    private final List<Card> heldCards = new ArrayList<>();
    private final Set<Integer> earnedStamps = new HashSet<>();
    private int cardsLeft;
    private int stamina;
    private int playedCards;
    private boolean ready;
    private boolean hasReviveCard;
    private boolean knockedOut;

    public SnowPlayer(String username, String displayName, int userId, int color, int rank, SnowElement element, boolean member, List<Card> powerCards) {
        super(username, displayName, userId, element.ordinal(), color, rank, powerCards);
        this.element = element;
        this.hasReviveCard = member;
        this.cardsLeft = powerCards.size();
    }

    public AnimationWatch animations() {
        return animations;
    }

    public SnowElement element() {
        return element;
    }

    @Override
    public boolean isReady() {
        return ready || hasLeft();
    }

    public void setReady(boolean ready) {
        this.ready = ready;
    }

    public boolean hasReviveCard() {
        return hasReviveCard;
    }

    public void useReviveCard() {
        hasReviveCard = false;
    }

    public boolean wasKnockedOut() {
        return knockedOut;
    }

    public void setKnockedOut() {
        knockedOut = true;
    }

    public Set<Integer> earnedStamps() {
        return earnedStamps;
    }

    public boolean hasCards() {
        return cardsLeft > 0 || !heldCards.isEmpty();
    }

    public int stamina() {
        return stamina;
    }

    public boolean gainStamina() {
        stamina += STAMINA_PER_ACTION;
        if(stamina < FULL_STAMINA) {
            return false;
        }

        stamina = 0;

        return true;
    }

    public Card takeCard() {
        if(cardsLeft == 0 || heldCards.size() >= MAX_CARDS) {
            return null;
        }

        cardsLeft--;
        Card card = drawCard();
        heldCards.add(card);

        return card;
    }

    public boolean holdsMaxCards() {
        return heldCards.size() >= MAX_CARDS;
    }

    public Card findCard(int cardId) {
        return heldCards.stream().filter(card -> card.id() == cardId).findFirst().orElse(null);
    }

    public int playCard(Card card) {
        heldCards.remove(card);
        playedCards++;

        return playedCards;
    }
}
