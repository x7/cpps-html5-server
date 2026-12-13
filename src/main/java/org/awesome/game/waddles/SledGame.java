package org.awesome.game.waddles;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class SledGame {
    private final int waddle;
    private final List<String> players;
    private final Set<String> ready = new HashSet<>();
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
}
