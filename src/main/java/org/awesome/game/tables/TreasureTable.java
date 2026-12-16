package org.awesome.game.tables;

import org.awesome.game.world.Server;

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
    private static final int RARE_GEM_VALUE = GEM_VALUE * 4;

    private static final int EMPTY = 0;
    private static final int COIN = 1;
    private static final int GEM = 2;
    private static final int GEM_PIECE = 3;
    private static final int RARE_GEM = 4;

    private final int[][] treasures = new int[SIZE][SIZE];
    private final List<Integer> moves = new ArrayList<>();

    public TreasureTable(Server server, int id, String room) {
        super(server, id, room);
        clearBoard();
    }

    @Override
    public List<Integer> getBoard() {
        if(!isStarted()) {
            return List.of();
        }

        List<Integer> board = new ArrayList<>(flatten(treasures));
        board.addAll(moves);

        return board;
    }

    @Override
    protected Map<String, Object> play(int seat, int move) {
        int firstMove = seat * SIZE;
        if(move < firstMove || move >= firstMove + SIZE || moves.contains(move) || moves.size() >= TURNS) {
            return null;
        }

        moves.add(move);
        turn = 1 - turn;

        return Map.of("seat", seat, "move", move);
    }

    @Override
    public Map<String, Object> getResult() {
        return moves.size() < TURNS ? null : Map.of();
    }

    @Override
    public int[] getPayouts() {
        int total = 0;
        for(int row = 0; row < SIZE; row++) {
            for(int column = 0; column < SIZE; column++) {
                total += getTreasureValue(row, column);
            }
        }

        return new int[] { total, total };
    }

    private int getTreasureValue(int row, int column) {
        int treasure = treasures[row][column];
        if(treasure == COIN && isDug(row, column)) {
            return 1;
        }

        boolean gem = treasure == GEM || treasure == RARE_GEM;
        if(!gem || !isDug(row, column) || !isDug(row + 1, column + 1)) {
            return 0;
        }

        return treasure == RARE_GEM ? RARE_GEM_VALUE : GEM_VALUE;
    }

    private boolean isDug(int row, int column) {
        return moves.contains(row) && moves.contains(SIZE + column);
    }

    @Override
    protected void clearBoard() {
        moves.clear();
        for(int[] row : treasures) {
            Arrays.fill(row, EMPTY);
        }

        addGems();
        addCoins();
    }

    private void addGems() {
        ThreadLocalRandom random = ThreadLocalRandom.current();
        boolean hasRareGem = false;
        int gems = 0;
        while(gems < GEMS) {
            int row = random.nextInt(SIZE - 1);
            int column = random.nextInt(SIZE - 1);
            if(!hasSpaceForGem(row, column)) {
                continue;
            }

            boolean rare = !hasRareGem && random.nextInt(RARE_CHANCE) == 0;
            hasRareGem = hasRareGem || rare;
            treasures[row][column] = rare ? RARE_GEM : GEM;
            treasures[row][column + 1] = GEM_PIECE;
            treasures[row + 1][column] = GEM_PIECE;
            treasures[row + 1][column + 1] = GEM_PIECE;
            gems++;
        }
    }

    private boolean hasSpaceForGem(int row, int column) {
        return treasures[row][column] == EMPTY && treasures[row][column + 1] == EMPTY
            && treasures[row + 1][column] == EMPTY && treasures[row + 1][column + 1] == EMPTY;
    }

    private void addCoins() {
        ThreadLocalRandom random = ThreadLocalRandom.current();
        for(int i = 0; i < COIN_TRIES; i++) {
            int row = random.nextInt(SIZE);
            int column = random.nextInt(SIZE);
            if(treasures[row][column] == EMPTY) {
                treasures[row][column] = COIN;
            }
        }
    }
}
