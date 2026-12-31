package org.awesome.game.waddles;

import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class SledGame {
    private static final int[] PAYOUTS = { 20, 10, 5, 5 };
    // really 2 seconds, but the game clock can run ahead on a slow pc
    private static final double COUNTDOWN = 0.5;

    private final int waddleId;
    private final List<String> players;
    private final Set<String> readyPlayers = new HashSet<>();
    private final Set<String> paidPlayers = new HashSet<>();
    private final Map<String, SledRun> runs = new HashMap<>();
    private boolean started;
    private long startedAt;

    public SledGame(int waddleId, List<String> players) {
        this.waddleId = waddleId;
        this.players = players;
        for(int seat = 0; seat < players.size(); seat++) {
            runs.put(players.get(seat), new SledRun(waddleId, seat));
        }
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
        startedAt = System.nanoTime();

        return true;
    }

    public String playMove(String username, Object code, Double y, Double time) {
        if(!started || code == null || y == null || time == null) {
            return "moved before the race started";
        }

        return runs.get(username).play(code, y, time, getSecondsPassed());
    }

    public String finish(String username) {
        if(!started) {
            return "claimed the finish line before the race started";
        }

        return paidPlayers.contains(username) ? null : runs.get(username).finish(getSecondsPassed());
    }

    public boolean hasCheated(String username) {
        return runs.get(username).hasCheated();
    }

    private double getSecondsPassed() {
        return (System.nanoTime() - startedAt) / 1e9 - COUNTDOWN;
    }

    public int takePayout(String username) {
        if(!started || !runs.get(username).hasFinished() || !paidPlayers.add(username)) {
            return -1;
        }

        return PAYOUTS[Math.min(paidPlayers.size(), PAYOUTS.length) - 1];
    }
}
