package org.awesome.game.cardjitsu.water;

import org.awesome.game.cardjitsu.Card;
import org.awesome.game.cardjitsu.CardPlayer;
import org.awesome.game.cardjitsu.DealtCard;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;

public class WaterPlayer extends CardPlayer {
    private static final int START_CARDS = 5;
    private static final int MAX_CARDS = 10;
    private static final long JUMP_TIME = TimeUnit.MILLISECONDS.toNanos(500);
    private static final long SPARE_TIME = TimeUnit.SECONDS.toNanos(1);

    private final List<Card> ownedCards;
    private final List<Card> pile = new ArrayList<>();
    private WaterCell cell;
    private WaterCell lastCell;
    private long landsAt = System.nanoTime();
    private boolean tooFast;
    private DealtCard chosenCard;
    private int dealtCards;
    private int place;
    private int closeCalls;
    private int clearedStones;

    public WaterPlayer(String username, String displayName, int userId, int seat, int color, int rank, List<Card> ownedCards) {
        super(username, displayName, userId, seat, color, rank, ownedCards);
        this.ownedCards = ownedCards;
        if(!isBot()) {
            dealStartCards();
        }
    }

    private void dealStartCards() {
        for(int count = 0; count < START_CARDS; count++) {
            dealCard();
        }
    }

    public DealtCard dealCard() {
        DealtCard card = new DealtCard(dealtCards, drawCard());
        dealtCards++;
        hand().put(card.id(), card);

        DealtCard oldCard = hand().remove(card.id() - MAX_CARDS);
        if(oldCard != null && oldCard == chosenCard) {
            chosenCard = null;
        }

        return card;
    }

    @Override
    public Card drawCard() {
        if(pile.isEmpty()) {
            pile.addAll(ownedCards);
            Collections.shuffle(pile);
        }

        return pile.remove(0);
    }

    public void chooseCard(int id) {
        chosenCard = hand().get(id);
    }

    public Card chosenCard() {
        return chosenCard == null ? null : chosenCard.card();
    }

    public void useCard() {
        hand().remove(chosenCard.id());
        chosenCard = null;
    }

    public WaterCell cell() {
        return cell;
    }

    public void jumpTo(WaterCell newCell) {
        if(cell != null) {
            cell.setOccupied(false);
        }

        lastCell = cell;
        cell = newCell;
        cell.setOccupied(true);
    }

    public boolean isInAir() {
        return System.nanoTime() < landsAt;
    }

    public void startJump() {
        landsAt = Math.max(landsAt, System.nanoTime() - SPARE_TIME) + JUMP_TIME;
    }

    public boolean wasTooFast() {
        return tooFast;
    }

    public void setTooFast() {
        tooFast = true;
    }

    // they can click a second stone before the first jump shows up, but only next to where they stood
    public boolean couldReach(WaterCell target) {
        return !isInAir() || lastCell == null || lastCell.isNextTo(target);
    }

    public int place() {
        return place;
    }

    public void setPlace(int place) {
        this.place = place;
    }

    public int closeCalls() {
        return closeCalls;
    }

    public void addCloseCall() {
        closeCalls++;
    }

    public int clearedStones() {
        return clearedStones;
    }

    public void addClearedStones(int amount) {
        clearedStones += amount;
    }

    public boolean isRacing() {
        return place == 0;
    }

    public List<String> getHandData() {
        return hand().values().stream().map(DealtCard::toData).toList();
    }

    @Override
    public Map<String, Object> toMap() {
        Map<String, Object> info = new HashMap<>(super.toMap());
        info.put("cell", cell.id());
        info.put("sensei", isBot());

        return info;
    }
}
