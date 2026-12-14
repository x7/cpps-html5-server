package org.awesome.game.tables;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public class MancalaTable extends Table {
    private static final int CUPS = 14;
    private static final int STONES = 4;
    private static final int[] MANCALAS = { 6, 13 };

    private final int[] board = new int[CUPS];
    private Map<String, Object> result;

    public MancalaTable(int id, String room) {
        super(id, room);
        clearBoard();
    }

    @Override
    public List<Integer> getBoard() {
        List<Integer> ret = new ArrayList<>();
        for(int cup : board) {
            ret.add(cup);
        }

        return ret;
    }

    // seat 0 owns cups 0-5 and mancala 6, seat 1 owns 7-12 and 13
    private boolean isOwnCup(int seat, int cup) {
        int mancala = MANCALAS[seat];

        return cup < mancala && cup >= mancala - 6;
    }

    @Override
    protected Map<String, Object> play(int seat, int cup) {
        if(cup < 0 || cup >= CUPS || !isOwnCup(seat, cup) || board[cup] == 0) {
            return null;
        }

        int hand = board[cup];
        int pos = cup;
        board[cup] = 0;
        while(hand > 0) {
            pos = (pos + 1) % CUPS;
            if(pos == MANCALAS[1 - seat]) {
                continue;
            }

            board[pos]++;
            hand--;
        }

        String command = finishMove(seat, pos);
        if(isSideEmpty(0) || isSideEmpty(1)) {
            result = Map.of();
        }

        return Map.of("seat", seat, "cup", cup, "command", command);
    }

    private String finishMove(int seat, int last) {
        if(last == MANCALAS[seat]) {
            return "f";
        }

        turn = 1 - turn;
        int opposite = 12 - last;
        if(!isOwnCup(seat, last) || board[last] != 1 || board[opposite] == 0) {
            return "";
        }

        board[MANCALAS[seat]] += board[opposite] + 1;
        board[opposite] = 0;
        board[last] = 0;

        return "c";
    }

    private boolean isSideEmpty(int seat) {
        int mancala = MANCALAS[seat];
        for(int cup = mancala - 6; cup < mancala; cup++) {
            if(board[cup] > 0) {
                return false;
            }
        }

        return true;
    }

    @Override
    public Map<String, Object> getResult() {
        return result;
    }

    @Override
    public int[] getPayouts() {
        int first = getTotal(0);
        int second = getTotal(1);
        if(first == second) {
            return versusPayouts(-1);
        }

        return versusPayouts(first > second ? 0 : 1);
    }

    private int getTotal(int seat) {
        int mancala = MANCALAS[seat];
        int ret = 0;
        for(int cup = mancala - 6; cup <= mancala; cup++) {
            ret += board[cup];
        }

        return ret;
    }

    @Override
    protected void clearBoard() {
        for(int cup = 0; cup < CUPS; cup++) {
            board[cup] = STONES;
        }

        board[MANCALAS[0]] = 0;
        board[MANCALAS[1]] = 0;
        result = null;
    }
}
