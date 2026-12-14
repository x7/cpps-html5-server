package org.awesome.game.cardjitsu;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;

public class CardPlayer {
    private static final Random random = new Random();

    private final String username;
    private final String displayName;
    private final int userId;
    private final int seat;
    private final int color;
    private final int rank;
    private final List<Card> pool = new ArrayList<>();
    private final Map<Integer, DealtCard> hand = new LinkedHashMap<>();
    private final List<DealtCard> wins = new ArrayList<>();
    private DealtCard pick;
    private boolean ready;
    private boolean left;

    public CardPlayer(String username, String displayName, int userId, int seat, int color, int rank, List<Card> deck) {
        this.username = username;
        this.displayName = displayName;
        this.userId = userId;
        this.seat = seat;
        this.color = color;
        this.rank = rank;
        pool.addAll(deck);
        Collections.shuffle(pool);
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

    public int color() {
        return color;
    }

    public int rank() {
        return rank;
    }

    public Map<Integer, DealtCard> hand() {
        return hand;
    }

    public List<DealtCard> wins() {
        return wins;
    }

    public DealtCard pick() {
        return pick;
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

    public Card draw() {
        if(pool.isEmpty()) {
            return null;
        }

        return pool.remove(random.nextInt(pool.size()));
    }

    public boolean pickCard(int id) {
        DealtCard card = hand.remove(id);
        if(card == null) {
            return false;
        }

        pick = card;

        return true;
    }

    public DealtCard takePick() {
        DealtCard ret = pick;
        pick = null;
        pool.add(ret.card());

        return ret;
    }
}
