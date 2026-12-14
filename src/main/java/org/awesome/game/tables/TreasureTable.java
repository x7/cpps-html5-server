package org.awesome.game.tables;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

public class TreasureTable extends Table {
    private static final int SIZE = 10;
    private static final int GEMS = 3;
    private static final int COIN_TRIES = 34;
    private static final int TURNS = 12;
    private static final int RARE_CHANCE = 20;
    private static final int GEM_VALUE = 25;
    private static final int RARE_BONUS = GEM_VALUE * 3;

    private static final int NONE = 0;
    private static final int COIN = 1;
    private static final int GEM = 2;
    private static final int GEM_PIECE = 3;
    private static final int GEM_RARE = 4;

    private final int[][] map = new int[SIZE][SIZE];
    private final List<Integer> moves = new ArrayList<>();

    public TreasureTable(int id, String room) {
        super(id, room);
        clearBoard();
    }

    @Override
    public List<Integer> getBoard() {
        List<Integer> ret = new ArrayList<>();
        if(!isStarted()) {
            return ret;
        }

        for(int[] row : map) {
            for(int cell : row) {
                ret.add(cell);
            }
        }

        ret.addAll(moves);

        return ret;
    }

    @Override
    protected Map<String, Object> play(int seat, int move) {
        int first = seat * SIZE;
        if(move < first || move >= first + SIZE || moves.contains(move) || moves.size() >= TURNS) {
            return null;
        }

        moves.add(move);
        turn = 1 - turn;

        return Map.of("seat", seat, "move", move);
    }

    @Override
    public Map<String, Object> getResult() {
        if(moves.size() < TURNS) {
            return null;
        }

        return Map.of();
    }

    @Override
    public int[] getPayouts() {
        int total = 0;
        for(int y = 0; y < SIZE; y++) {
            for(int x = 0; x < SIZE; x++) {
                total += getTreasure(y, x);
            }
        }

        return new int[] { total, total };
    }

    private int getTreasure(int y, int x) {
        int cell = map[y][x];
        if(cell == COIN) {
            return isDug(y, x) ? 1 : 0;
        }

        if(cell != GEM && cell != GEM_RARE) {
            return 0;
        }

        if(!isDug(y, x) || !isDug(y + 1, x) || !isDug(y, x + 1) || !isDug(y + 1, x + 1)) {
            return 0;
        }

        return cell == GEM_RARE ? GEM_VALUE + RARE_BONUS : GEM_VALUE;
    }

    private boolean isDug(int y, int x) {
        return moves.contains(y) && moves.contains(SIZE + x);
    }

    @Override
    protected void clearBoard() {
        moves.clear();
        for(int[] row : map) {
            Arrays.fill(row, NONE);
        }

        addGems();
        addCoins();
    }

    private void addGems() {
        ThreadLocalRandom random = ThreadLocalRandom.current();
        List<int[]> anchors = new ArrayList<>();
        while(anchors.size() < GEMS) {
            int[] spot = { random.nextInt(SIZE - 1), random.nextInt(SIZE - 1) };
            if(isNearGem(anchors, spot)) {
                continue;
            }

            anchors.add(spot);
        }

        boolean rare = false;
        for(int[] spot : anchors) {
            int y = spot[0];
            int x = spot[1];
            boolean isRare = !rare && random.nextInt(RARE_CHANCE) == 0;
            rare |= isRare;
            map[y][x] = isRare ? GEM_RARE : GEM;
            map[y][x + 1] = GEM_PIECE;
            map[y + 1][x] = GEM_PIECE;
            map[y + 1][x + 1] = GEM_PIECE;
        }
    }

    private boolean isNearGem(List<int[]> anchors, int[] spot) {
        for(int[] gem : anchors) {
            if(Math.abs(gem[0] - spot[0]) <= 1 && Math.abs(gem[1] - spot[1]) <= 1) {
                return true;
            }
        }

        return false;
    }

    private void addCoins() {
        ThreadLocalRandom random = ThreadLocalRandom.current();
        for(int idx = 0; idx < COIN_TRIES; idx++) {
            int y = random.nextInt(SIZE);
            int x = random.nextInt(SIZE);
            if(map[y][x] == NONE) {
                map[y][x] = COIN;
            }
        }
    }
}
