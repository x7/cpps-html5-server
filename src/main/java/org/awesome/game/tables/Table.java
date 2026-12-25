package org.awesome.game.tables;

import org.awesome.game.world.Server;

import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Stream;

public abstract class Table {
    private static final int WIN_COINS = 10;
    private static final int LOSE_COINS = 5;

    private final Server server;
    private final int id;
    private final String room;
    private final String[] usernames = new String[2];
    private final String[] displayNames = new String[2];
    private final Set<String> spectators = new LinkedHashSet<>();
    private boolean started;
    protected int turn;

    protected Table(Server server, int id, String room) {
        this.server = server;
        this.id = id;
        this.room = room;
    }

    public abstract List<Integer> getBoard();

    protected abstract Map<String, Object> play(int seat, int move);

    public abstract Map<String, Object> getResult();

    public abstract int[] getPayouts();

    protected abstract void clearBoard();

    public int getStampGroup() {
        return 0;
    }

    public List<Integer> getEarnedStamps() {
        return List.of();
    }

    public Server server() {
        return server;
    }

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
        int seat = started ? -1 : seatOf(null);
        if(seat < 0) {
            spectators.add(username);
            return -1;
        }

        usernames[seat] = username;
        displayNames[seat] = displayName;
        started = getPlayerCount() == usernames.length;

        return seat;
    }

    public int seatOf(String username) {
        return Arrays.asList(usernames).indexOf(username);
    }

    public String playerAt(int seat) {
        return usernames[seat];
    }

    public String nameOf(int seat) {
        return displayNames[seat];
    }

    public void stand(String username) {
        spectators.remove(username);
        int seat = seatOf(username);
        if(seat >= 0) {
            usernames[seat] = null;
            displayNames[seat] = null;
        }
    }

    public int getPlayerCount() {
        return (int) Arrays.stream(usernames).filter(Objects::nonNull).count();
    }

    public List<String> getMembers() {
        return Stream.concat(Arrays.stream(usernames).filter(Objects::nonNull), spectators.stream()).toList();
    }

    public List<String> getNames() {
        return Arrays.stream(displayNames).map(name -> name == null ? "" : name).toList();
    }

    public void reset() {
        Arrays.fill(usernames, null);
        Arrays.fill(displayNames, null);
        spectators.clear();
        clearBoard();
        turn = 0;
        started = false;
    }

    protected static int[] getWinnerPayouts(int winner) {
        int[] payouts = { LOSE_COINS, LOSE_COINS };
        if(winner >= 0) {
            payouts[winner] = WIN_COINS;
        }

        return payouts;
    }

    protected static List<Integer> flatten(int[][] board) {
        return Arrays.stream(board).flatMapToInt(Arrays::stream).boxed().toList();
    }
}
