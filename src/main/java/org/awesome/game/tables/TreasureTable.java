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
    private static final int SHINE = 5;

    private static final int STAMP_GROUP = 56;
    private static final int GEM_SKILLS = 414;
    private static final int COLLECTOR = 416;
    private static final int IN_THE_ROUGH = 418;
    private static final int GEM_EXPERT = 420;
    private static final int GEM_PRO = 422;
    private static final int EXPERT_TURNS = 6;
    private static final int PRO_TURNS = 7;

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

        List<Integer> board = new ArrayList<>(getVisibleTreasures());
        board.addAll(moves);

        return board;
    }

    // players only get what they can see, the rest would show cheaters where to dig
    private List<Integer> getVisibleTreasures() {
        List<Integer> visible = new ArrayList<>();
        for(int cell = 0; cell < SIZE * SIZE; cell++) {
            visible.add(getVisibleTreasure(cell / SIZE, cell % SIZE));
        }

        return visible;
    }

    private int getVisibleTreasure(int row, int column) {
        int treasure = treasures[row][column];
        boolean rowDug = moves.contains(row);
        boolean columnDug = moves.contains(SIZE + column);
        if((rowDug && columnDug) || (isGem(treasure) && isGemTouched(row, column))) {
            return treasure;
        }

        return treasure != EMPTY && (rowDug || columnDug) ? SHINE : EMPTY;
    }

    private boolean isGemTouched(int row, int column) {
        boolean rowDug = moves.contains(row) || moves.contains(row + 1);

        return rowDug && (moves.contains(SIZE + column) || moves.contains(SIZE + column + 1));
    }

    private static boolean isGem(int treasure) {
        return treasure == GEM || treasure == RARE_GEM;
    }

    @Override
    protected Map<String, Object> play(int seat, int move) {
        int firstMove = seat * SIZE;
        if(move < firstMove || move >= firstMove + SIZE || moves.contains(move) || moves.size() >= TURNS) {
            return null;
        }

        moves.add(move);
        turn = 1 - turn;

        return Map.of("seat", seat, "move", move, "treasures", getVisibleTreasures());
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

    @Override
    public int getStampGroup() {
        return STAMP_GROUP;
    }

    @Override
    public List<Integer> getEarnedStamps() {
        List<Integer> stamps = new ArrayList<>();
        addStamp(stamps, GEM_SKILLS, countGems(TURNS) >= 2);
        addStamp(stamps, COLLECTOR, countFound(COIN, TURNS) >= 8);
        addStamp(stamps, IN_THE_ROUGH, countFound(RARE_GEM, TURNS) > 0);
        addStamp(stamps, GEM_EXPERT, countGems(EXPERT_TURNS) > 0);
        addStamp(stamps, GEM_PRO, countGems(PRO_TURNS) >= 2);

        return stamps;
    }

    private static void addStamp(List<Integer> stamps, int stampId, boolean earned) {
        if(earned) {
            stamps.add(stampId);
        }
    }

    private int countGems(int turns) {
        return countFound(GEM, turns) + countFound(RARE_GEM, turns);
    }

    private int countFound(int treasure, int turns) {
        List<Integer> firstMoves = moves.subList(0, turns);
        int found = 0;
        for(int cell = 0; cell < SIZE * SIZE; cell++) {
            int row = cell / SIZE;
            int column = cell % SIZE;
            if(treasures[row][column] == treasure && isFound(row, column, firstMoves)) {
                found++;
            }
        }

        return found;
    }

    private int getTreasureValue(int row, int column) {
        if(!isFound(row, column, moves)) {
            return 0;
        }

        return switch(treasures[row][column]) {
            case COIN -> 1;
            case GEM -> GEM_VALUE;
            case RARE_GEM -> RARE_GEM_VALUE;
            default -> 0;
        };
    }

    private boolean isFound(int row, int column, List<Integer> madeMoves) {
        boolean gem = isGem(treasures[row][column]);

        return isDug(row, column, madeMoves) && (!gem || isDug(row + 1, column + 1, madeMoves));
    }

    private static boolean isDug(int row, int column, List<Integer> madeMoves) {
        return madeMoves.contains(row) && madeMoves.contains(SIZE + column);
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
