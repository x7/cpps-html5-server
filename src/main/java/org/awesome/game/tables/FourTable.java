package org.awesome.game.tables;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

public class FourTable extends Table {
    private static final int WIDTH = 7;
    private static final int HEIGHT = 6;
    private static final int[][] LINES = { { 0, 1 }, { 1, 0 }, { 1, 1 }, { -1, 1 } };

    private final int[][] board = new int[WIDTH][HEIGHT];
    private Map<String, Object> result;
    private int winner = -1;

    public FourTable(int id, String room) {
        super(id, room);
    }

    @Override
    public List<Integer> getBoard() {
        List<Integer> ret = new ArrayList<>();
        for(int[] column : board) {
            for(int cell : column) {
                ret.add(cell);
            }
        }

        return ret;
    }

    @Override
    protected Map<String, Object> play(int seat, int column) {
        if(column < 0 || column >= WIDTH) {
            return null;
        }

        int row = HEIGHT - 1;
        while(row >= 0 && board[column][row] != 0) {
            row--;
        }

        if(row < 0) {
            return null;
        }

        board[column][row] = seat + 1;
        turn = 1 - turn;
        boolean win = isWin(column, row);
        if(win) {
            winner = seat;
        }

        if(win || isFull()) {
            result = Map.of("draw", !win);
        }

        return Map.of("seat", seat, "x", column, "y", row);
    }

    @Override
    public Map<String, Object> getResult() {
        return result;
    }

    @Override
    public int[] getPayouts() {
        return versusPayouts(winner);
    }

    private boolean isWin(int x, int y) {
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

    private boolean isFull() {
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

    @Override
    protected void clearBoard() {
        for(int[] column : board) {
            Arrays.fill(column, 0);
        }

        result = null;
        winner = -1;
    }
}
