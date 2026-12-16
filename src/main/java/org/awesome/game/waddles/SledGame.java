package org.awesome.game.waddles;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class SledGame {
    private static final int[] PAYOUTS = { 20, 10, 5, 5 };

    private final int waddleId;
    private final List<String> players;
    private final Set<String> readyPlayers = new HashSet<>();
    private final Set<String> paidPlayers = new HashSet<>();
    private boolean started;

    public SledGame(int waddleId, List<String> players) {
        this.waddleId = waddleId;
        this.players = players;
    }

    public int waddleId() {
        return waddleId;
    }

    public List<String> players() {
        return players;
    }

    public int seatOf(String username) {
        return players.indexOf(username);
    }

    public void setReady(String username) {
        readyPlayers.add(username);
    }

    public boolean tryStart(List<String> playersInGame) {
        if(started || !readyPlayers.containsAll(playersInGame)) {
            return false;
        }

        started = true;

        return true;
    }

    public int takePayout(String username) {
        if(!started || !players.contains(username) || !paidPlayers.add(username)) {
            return -1;
        }

        return PAYOUTS[Math.min(paidPlayers.size(), PAYOUTS.length) - 1];
    }
}
