package org.awesome.game.tables;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

public class FourTable {
    public static final int WIDTH = 7;
    public static final int HEIGHT = 6;

    private static final int[][] LINES = { { 0, 1 }, { 1, 0 }, { 1, 1 }, { -1, 1 } };

    private final int id;
    private final String room;
    private final String[] seats = new String[2];
    private final String[] names = new String[2];
    private final Set<String> spectators = new LinkedHashSet<>();
    private final int[][] board = new int[WIDTH][HEIGHT];
    private int turn;
    private boolean started;

    public FourTable(int id, String room) {
        this.id = id;
        this.room = room;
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

    public List<Integer> getBoard() {
        List<Integer> ret = new ArrayList<>();
        for(int[] column : board) {
            for(int cell : column) {
                ret.add(cell);
            }
        }

        return ret;
    }

    public int getTurn() {
        return turn;
    }

    // returns the row the coin landed in, -1 if the move isn't allowed
    public int drop(int seat, int column) {
        if(!started || seat != turn || column < 0 || column >= WIDTH) {
            return -1;
        }

        for(int row = HEIGHT - 1; row >= 0; row--) {
            if(board[column][row] == 0) {
                board[column][row] = seat + 1;
                turn = 1 - turn;
                return row;
            }
        }

        return -1;
    }

    public boolean isWin(int x, int y) {
        int coin = board[x][y];
        for(int[] line : LINES) {
            int dx = line[0];
            int dy = line[1];
            int sx = x;
            int sy = y;
            while(isCoin(sx - dx, sy - dy, coin)) {
                sx -= dx;
                sy -= dy;
            }

            int len = 1;
            while(isCoin(sx + dx * len, sy + dy * len, coin)) {
                len++;
            }

            if(len >= 4) {
                return true;
            }
        }

        return false;
    }

    public boolean isFull() {
        for(int[] column : board) {
            if(column[0] == 0) {
                return false;
            }
        }

        return true;
    }

    private boolean isCoin(int x, int y, int coin) {
        if(x < 0 || y < 0 || x >= WIDTH || y >= HEIGHT) {
            return false;
        }

        return board[x][y] == coin;
    }

    public void reset() {
        Arrays.fill(seats, null);
        Arrays.fill(names, null);
        spectators.clear();
        for(int[] column : board) {
            Arrays.fill(column, 0);
        }

        turn = 0;
        started = false;
    }
}
