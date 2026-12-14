package org.awesome.game.waddles;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class SledGame {
    private static final int[] PAYOUTS = { 20, 10, 5, 5 };

    private final int waddle;
    private final List<String> players;
    private final Set<String> ready = new HashSet<>();
    private final Set<String> paid = new HashSet<>();
    private boolean started;

    public SledGame(int waddle, List<String> players) {
        this.waddle = waddle;
        this.players = players;
    }

    public int waddle() {
        return waddle;
    }

    public List<String> players() {
        return players;
    }

    public int seatOf(String username) {
        return players.indexOf(username);
    }

    public void setReady(String username) {
        ready.add(username);
    }

    public boolean tryStart(Set<String> inGame) {
        if(started || !ready.containsAll(inGame)) {
            return false;
        }

        started = true;

        return true;
    }

    public int takePayout(String username) {
        if(!started || !players.contains(username) || !paid.add(username)) {
            return -1;
        }

        return PAYOUTS[Math.min(paid.size(), PAYOUTS.length) - 1];
    }
}
