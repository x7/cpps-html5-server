package org.awesome.game.tables;

import org.awesome.game.world.Server;

import java.util.Arrays;
import java.util.List;
import java.util.Map;

public class FourTable extends Table {
    private static final int WIDTH = 7;
    private static final int HEIGHT = 6;
    private static final int COINS_TO_WIN = 4;
    private static final int[][] DIRECTIONS = { { 0, 1 }, { 1, 0 }, { 1, 1 }, { -1, 1 } };

    private final int[][] board = new int[WIDTH][HEIGHT];
    private Map<String, Object> result;
    private int winner = -1;

    public FourTable(Server server, int id, String room) {
        super(server, id, room);
    }

    @Override
    public List<Integer> getBoard() {
        return flatten(board);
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
        if(isWin(column, row)) {
            winner = seat;
        }

        if(winner >= 0 || isFull()) {
            result = Map.of("draw", winner < 0);
        }

        return Map.of("seat", seat, "x", column, "y", row);
    }

    @Override
    public Map<String, Object> getResult() {
        return result;
    }

    @Override
    public int[] getPayouts() {
        return getWinnerPayouts(winner);
    }

    private boolean isWin(int x, int y) {
        for(int[] direction : DIRECTIONS) {
            int coins = 1 + countCoins(x, y, direction[0], direction[1]) + countCoins(x, y, -direction[0], -direction[1]);
            if(coins >= COINS_TO_WIN) {
                return true;
            }
        }

        return false;
    }

    private int countCoins(int x, int y, int stepX, int stepY) {
        int coins = 0;
        while(isCoin(x + stepX * (coins + 1), y + stepY * (coins + 1), board[x][y])) {
            coins++;
        }

        return coins;
    }

    private boolean isCoin(int x, int y, int coin) {
        return x >= 0 && y >= 0 && x < WIDTH && y < HEIGHT && board[x][y] == coin;
    }

    private boolean isFull() {
        return Arrays.stream(board).noneMatch(column -> column[0] == 0);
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
