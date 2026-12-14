package org.awesome.game.tables;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

public abstract class Table {
    private static final int WIN_COINS = 10;
    private static final int LOSE_COINS = 5;

    private final int id;
    private final String room;
    private final String[] seats = new String[2];
    private final String[] names = new String[2];
    private final Set<String> spectators = new LinkedHashSet<>();
    protected int turn;
    private boolean started;

    protected Table(int id, String room) {
        this.id = id;
        this.room = room;
    }

    public abstract List<Integer> getBoard();

    // what everyone at the table gets told about a move, null if the move isn't allowed
    protected abstract Map<String, Object> play(int seat, int move);

    // null while the game is still going
    public abstract Map<String, Object> getResult();

    protected abstract void clearBoard();

    public abstract int[] getPayouts();

    public int id() {
        return id;
    }

    public String room() {
        return room;
    }

    public boolean isStarted() {
        return started;
    }

    public int getTurn() {
        return turn;
    }

    public Map<String, Object> move(int seat, int move) {
        if(!started || seat != turn) {
            return null;
        }

        return play(seat, move);
    }

    public int sit(String username, String displayName) {
        if(started) {
            return -1;
        }

        for(int seat = 0; seat < seats.length; seat++) {
            if(seats[seat] == null) {
                seats[seat] = username;
                names[seat] = displayName;
                started = seats[0] != null && seats[1] != null;
                return seat;
            }
        }

        return -1;
    }

    public void watch(String username) {
        spectators.add(username);
    }

    public int seatOf(String username) {
        return Arrays.asList(seats).indexOf(username);
    }

    public String playerAt(int seat) {
        return seats[seat];
    }

    public String nameOf(int seat) {
        return names[seat];
    }

    public void stand(String username) {
        spectators.remove(username);
        int seat = seatOf(username);
        if(seat < 0) {
            return;
        }

        seats[seat] = null;
        names[seat] = null;
    }

    public int count() {
        int ret = 0;
        for(String seat : seats) {
            if(seat != null) {
                ret++;
            }
        }

        return ret;
    }

    public List<String> members() {
        List<String> ret = new ArrayList<>();
        for(String seat : seats) {
            if(seat != null) {
                ret.add(seat);
            }
        }

        ret.addAll(spectators);

        return ret;
    }

    public List<String> getNames() {
        List<String> ret = new ArrayList<>();
        for(String name : names) {
            ret.add(name == null ? "" : name);
        }

        return ret;
    }

    public void reset() {
        Arrays.fill(seats, null);
        Arrays.fill(names, null);
        spectators.clear();
        clearBoard();
        turn = 0;
        started = false;
    }

    protected static int[] versusPayouts(int winner) {
        int[] ret = { LOSE_COINS, LOSE_COINS };
        if(winner >= 0) {
            ret[winner] = WIN_COINS;
        }

        return ret;
    }
}
