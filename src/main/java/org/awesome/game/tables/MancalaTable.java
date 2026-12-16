package org.awesome.game.tables;

import org.awesome.game.world.Server;

import java.util.Arrays;
import java.util.List;
import java.util.Map;

public class MancalaTable extends Table {
    private static final int CUPS = 14;
    private static final int CUPS_PER_SEAT = 6;
    private static final int STONES = 4;
    private static final int[] MANCALAS = { 6, 13 };

    private final int[] board = new int[CUPS];
    private Map<String, Object> result;

    public MancalaTable(Server server, int id, String room) {
        super(server, id, room);
        clearBoard();
    }

    @Override
    public List<Integer> getBoard() {
        return Arrays.stream(board).boxed().toList();
    }

    private boolean isOwnCup(int seat, int cup) {
        return cup >= MANCALAS[seat] - CUPS_PER_SEAT && cup < MANCALAS[seat];
    }

    @Override
    protected Map<String, Object> play(int seat, int cup) {
        if(!isOwnCup(seat, cup) || board[cup] == 0) {
            return null;
        }

        int stones = board[cup];
        int lastCup = cup;
        board[cup] = 0;
        while(stones > 0) {
            lastCup = (lastCup + 1) % CUPS;
            if(lastCup != MANCALAS[1 - seat]) {
                board[lastCup]++;
                stones--;
            }
        }

        String command = finishMove(seat, lastCup);
        if(countStones(0) == 0 || countStones(1) == 0) {
            result = Map.of();
        }

        return Map.of("seat", seat, "cup", cup, "command", command);
    }

    private String finishMove(int seat, int lastCup) {
        if(lastCup == MANCALAS[seat]) {
            return "f";
        }

        turn = 1 - turn;
        int oppositeCup = 12 - lastCup;
        if(!isOwnCup(seat, lastCup) || board[lastCup] != 1 || board[oppositeCup] == 0) {
            return "";
        }

        board[MANCALAS[seat]] += board[oppositeCup] + 1;
        board[oppositeCup] = 0;
        board[lastCup] = 0;

        return "c";
    }

    private int countStones(int seat) {
        return Arrays.stream(board, MANCALAS[seat] - CUPS_PER_SEAT, MANCALAS[seat]).sum();
    }

    @Override
    public Map<String, Object> getResult() {
        return result;
    }

    @Override
    public int[] getPayouts() {
        int firstTotal = countStones(0) + board[MANCALAS[0]];
        int secondTotal = countStones(1) + board[MANCALAS[1]];
        if(firstTotal == secondTotal) {
            return getWinnerPayouts(-1);
        }

        return getWinnerPayouts(firstTotal > secondTotal ? 0 : 1);
    }

    @Override
    protected void clearBoard() {
        Arrays.fill(board, STONES);
        board[MANCALAS[0]] = 0;
        board[MANCALAS[1]] = 0;
        result = null;
    }
}
