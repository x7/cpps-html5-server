package org.awesome.game.minigames.replay;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.HashSet;
import java.util.Map;
import java.util.Set;

// same rules as thiniceGame.js and thiniceLevel.js
public class ThinIceRun extends GameReplay {
    private static final JsonNode data = JsonUtil.readGameData("replays/thinice.json");
    private static final JsonNode levels = data.path("levels");
    private static final int STEPS_PER_SECOND = 23;
    private static final int NON_MEMBER_LAST_LEVEL = 10;
    private static final int TILE_SIZE = 24;
    private static final int LEFT = 156;
    private static final int TOP = 60;
    private static final int HIDDEN = 3000;
    private static final int NO_DIRECTION = -1;
    private static final int DOWN = 1;
    private static final int[][] DIRECTIONS = { { 0, -1 }, { 0, 1 }, { -1, 0 }, { 1, 0 } };
    private static final String BAG_LETTERS = "ABCDEFGHIJKLMNOPQR";

    private static final Map<Integer, Integer> BAG_STAMPS = Map.of(1, 63, 3, 64, 6, 65, 10, 67, 33, 70);
    private static final int ICE_FOR_STAMP = 480;
    // level: where its block has to end up
    private static final Map<Integer, int[]> BLOCK_GOALS = Map.of(
        13, new int[] { 276, 180 }, 14, new int[] { 204, 372 }, 15, new int[] { 180, 276 }, 16, new int[] { 372, 372 },
        17, new int[] { 348, 84 }, 18, new int[] { 180, 108 }, 19, new int[] { 324, 132 }
    );

    private static final int EMPTY = 0;
    private static final int ICE = 2;
    private static final int FLOOR = 3;
    private static final int THICK_ICE = 4;
    private static final int EXIT = 5;
    private static final int KEY = 6;
    private static final int COIN_BAG = 7;
    private static final int KEY_ON_FLOOR = 8;
    private static final int KEY_ON_THICK_ICE = 9;
    private static final int SECRET_SWITCH = 14;
    private static final int WALL = 20;
    private static final int LOCK = 21;
    private static final int WATER = 22;

    private final int lastLevel;
    private final boolean[] walls = new boolean[DIRECTIONS.length];
    private final boolean[] blockWalls = new boolean[DIRECTIONS.length];
    private final int[] player = new int[2];
    private final int[] target = new int[2];
    private final int[] block = new int[2];
    private final int[] blockTarget = new int[2];
    private final int[][] warps = new int[2][2];
    private final Set<Integer> blocksPlaced = new HashSet<>();
    private int[][] map;
    private int level = 1;
    private int layout;
    private int spawnX = LEFT + 14 * TILE_SIZE;
    private int spawnY = TOP + 10 * TILE_SIZE;
    private int tileX;
    private int tileY;
    private int currentTile;
    private int goal;
    private int melted;
    private int bags;
    private int solved;
    private int totalBags;
    private int iceMelted;
    private int totalIceMelted;
    private int tries = 1;
    private int keys;
    private int moveCooldown;
    private int slideCooldown;
    private int slideDirection;
    private int countdown = 1000;
    private int countdownFrame;
    private int savedScore;
    private int shownScore;
    private boolean lastSolved;
    private boolean warpsActive;
    private boolean blockWarpActive;
    private boolean sinking;
    private boolean waiting = true;
    private boolean over;

    public ThinIceRun(boolean member) {
        super(STEPS_PER_SECOND);
        lastLevel = member ? levels.size() : NON_MEMBER_LAST_LEVEL;
    }

    @Override
    protected int findScore() {
        return shownScore;
    }

    @Override
    protected void event(String name, JsonNode move) {
        if(name.equals("level") && waiting && !over) {
            layout = move.path(1).asInt() == 1 ? 1 : 0;
            waiting = false;
            buildLevel();
        }

        if(name.equals("reset") && !waiting && !sinking) {
            resetLevel();
        }
    }

    @Override
    protected void step(JsonNode input) {
        if(waiting || over) {
            return;
        }

        if(sinking) {
            sinking = false;
            resetLevel();
        }

        findWalls();
        if(enterWarp() || enterExit()) {
            return;
        }

        if(walls[0] && walls[1] && walls[2] && walls[3] && moveCooldown == 0) {
            sinking = true;
            return;
        }

        takePickup();
        startMove(input.asInt(NO_DIRECTION));
        moveCooldown = Math.max(0, moveCooldown - 1);
        slideCooldown = Math.max(0, slideCooldown - 1);
        moveTowards(player, target);
        moveBlock();
        checkBlockGoal();
        shownScore = savedScore + melted + bags * 100;
        updateCountdown();
    }

    private void resetLevel() {
        tries++;
        buildLevel();
    }

    private void buildLevel() {
        JsonNode levelData = levels.get(level - 1);
        if(layout >= levelData.path("layouts").size()) {
            layout = 0;
        }

        map = readMap(levelData.path("layouts").get(layout));
        goal = levelData.path("goal").asInt();
        JsonNode bonusBag = levelData.path("bonusBag");
        if(lastSolved && bonusBag.isObject()) {
            map[bonusBag.path("row").asInt()][bonusBag.path("col").asInt()] = COIN_BAG;
        }

        place(block, blockTarget, toPixels(levelData.path("block")));
        slideDirection = NO_DIRECTION;
        blockWarpActive = true;
        warps[0] = toPixels(levelData.path("warps").path(0));
        warps[1] = toPixels(levelData.path("warps").path(1));
        warpsActive = true;
        place(player, target, new int[] { spawnX, spawnY });
        keys = 0;
        melted = 0;
        bags = 0;
        iceMelted = 0;
    }

    private static int[] toPixels(JsonNode spot) {
        if(!spot.isObject()) {
            return new int[] { HIDDEN, HIDDEN };
        }

        return new int[] { LEFT + spot.path("col").asInt() * TILE_SIZE, TOP + spot.path("row").asInt() * TILE_SIZE };
    }

    private static void place(int[] spot, int[] goingTo, int[] place) {
        System.arraycopy(place, 0, spot, 0, 2);
        System.arraycopy(place, 0, goingTo, 0, 2);
    }

    private static int[][] readMap(JsonNode rows) {
        int[][] tiles = new int[rows.size()][];
        for(int row = 0; row < tiles.length; row++) {
            tiles[row] = rows.get(row).asText().chars().map(symbol -> readTile((char) symbol)).toArray();
        }

        return tiles;
    }

    private static int readTile(char symbol) {
        return switch(data.path("legend").path(String.valueOf(symbol)).asText()) {
            case "outside" -> 1;
            case "ice" -> ICE;
            case "floor" -> FLOOR;
            case "thickIce" -> THICK_ICE;
            case "exit" -> EXIT;
            case "key" -> KEY;
            case "coinBag" -> COIN_BAG;
            case "keyOnFloor" -> KEY_ON_FLOOR;
            case "keyOnThickIce" -> KEY_ON_THICK_ICE;
            case "warp" -> 11;
            case "hiddenPath" -> 13;
            case "secretSwitch" -> SECRET_SWITCH;
            case "wall" -> WALL;
            case "lock" -> LOCK;
            default -> EMPTY;
        };
    }

    private int getTile(int column, int row) {
        if(row < 0 || row >= map.length || column < 0 || column >= map[row].length) {
            return EMPTY;
        }

        return map[row][column];
    }

    private int getNeighbor(int direction) {
        return getTile(tileX + DIRECTIONS[direction][0], tileY + DIRECTIONS[direction][1]);
    }

    private boolean isBlockInFront(int direction) {
        return blockTarget[0] == player[0] + DIRECTIONS[direction][0] * TILE_SIZE && blockTarget[1] == player[1] + DIRECTIONS[direction][1] * TILE_SIZE;
    }

    private void findWalls() {
        tileX = Math.floorDiv(player[0] - LEFT, TILE_SIZE);
        tileY = Math.floorDiv(player[1] - TOP, TILE_SIZE);
        currentTile = getTile(tileX, tileY);
        findBlockWalls();
        for(int direction = 0; direction < DIRECTIONS.length; direction++) {
            boolean isWall = getNeighbor(direction) >= WALL;
            openLock(direction);
            walls[direction] = isWall || isBlockInFront(direction) && blockWalls[direction];
        }
    }

    private void findBlockWalls() {
        if(block[0] >= HIDDEN) {
            return;
        }

        int column = Math.floorDiv(blockTarget[0] - LEFT, TILE_SIZE);
        int row = Math.floorDiv(blockTarget[1] - TOP, TILE_SIZE);
        for(int direction = 0; direction < DIRECTIONS.length; direction++) {
            blockWalls[direction] = getTile(column + DIRECTIONS[direction][0], row + DIRECTIONS[direction][1]) >= WALL;
        }
    }

    private void openLock(int direction) {
        if(getNeighbor(direction) == LOCK && keys > 0) {
            keys--;
            map[tileY + DIRECTIONS[direction][1]][tileX + DIRECTIONS[direction][0]] = ICE;
        }
    }

    private int[] getWarpExit(int[] spot) {
        if(warps[0][0] == spot[0] && warps[0][1] == spot[1]) {
            return warps[1];
        }

        return warps[1][0] == spot[0] && warps[1][1] == spot[1] ? warps[0] : null;
    }

    private boolean enterWarp() {
        int[] exit = getWarpExit(player);
        boolean isMoving = player[0] != target[0] || player[1] != target[1];
        if(!warpsActive || moveCooldown != 0 || isMoving || exit == null) {
            return false;
        }

        warpsActive = false;
        place(player, target, exit);

        return true;
    }

    private boolean enterExit() {
        if(currentTile != EXIT || moveCooldown != 0) {
            return false;
        }

        savedScore += melted + bags * 100;
        lastSolved = melted == goal;
        if(lastSolved) {
            solved++;
            savedScore += tries == 1 ? melted * 2 : melted;
        }

        totalBags += bags;
        totalIceMelted += iceMelted;
        melted = 0;
        bags = 0;
        iceMelted = 0;
        tries = 1;
        waiting = true;
        if(level == lastLevel) {
            over = true;
            savedScore += solved == levels.size() ? countdown * 6 : 0;
            addStamp(solved == levels.size() ? 71 : null);
            shownScore = savedScore;

            return true;
        }

        spawnX = player[0];
        spawnY = player[1];
        level++;

        return true;
    }

    private void takePickup() {
        if(currentTile == COIN_BAG) {
            map[tileY][tileX] = ICE;
            bags++;
            addStamp(BAG_STAMPS.get(totalBags + bags));
        }

        int tileUnderKey = switch(currentTile) {
            case KEY -> ICE;
            case KEY_ON_FLOOR -> FLOOR;
            case KEY_ON_THICK_ICE -> THICK_ICE;
            default -> EMPTY;
        };
        if(tileUnderKey != EMPTY) {
            map[tileY][tileX] = tileUnderKey;
            keys++;
        }
    }

    private void startMove(int direction) {
        if(moveCooldown != 0 || direction < 0 || direction >= DIRECTIONS.length || walls[direction]) {
            return;
        }

        if(isBlockInFront(direction)) {
            slideDirection = direction;
        }

        meltCurrentTile();
        moveCooldown = 4;
        target[0] += DIRECTIONS[direction][0] * TILE_SIZE;
        target[1] += DIRECTIONS[direction][1] * TILE_SIZE;
    }

    private void meltCurrentTile() {
        if(currentTile == ICE || currentTile == THICK_ICE) {
            map[tileY][tileX] = currentTile == ICE ? WATER : ICE;
            melted++;
            iceMelted += currentTile == ICE ? 1 : 0;
            addStamp(totalIceMelted + iceMelted == ICE_FOR_STAMP ? 68 : null);
        }

        if(getNeighbor(DOWN) == SECRET_SWITCH) {
            openSecretArea();
            addStamp(66);
        }
    }

    private void openSecretArea() {
        JsonNode area = data.path("secretArea");
        for(int line = 0; line < area.path("map").size(); line++) {
            String symbols = area.path("map").get(line).asText();
            for(int position = 0; position < symbols.length(); position++) {
                openSecretTile(area.path("row").asInt() + line, area.path("col").asInt() + position, symbols.charAt(position));
            }
        }
    }

    private void openSecretTile(int row, int column, char symbol) {
        if(symbol == ' ') {
            return;
        }

        int bagNumber = BAG_LETTERS.indexOf(symbol) + 1;
        if(bagNumber == 0) {
            map[row][column] = readTile(symbol);
            return;
        }

        map[row][column] = solved >= bagNumber ? COIN_BAG : ICE;
    }

    private static void moveTowards(int[] spot, int[] goingTo) {
        if(spot[1] == goingTo[1]) {
            spot[0] += Integer.signum(goingTo[0] - spot[0]) * 8;
        }

        spot[1] += Integer.signum(goingTo[1] - spot[1]) * 8;
    }

    private void moveBlock() {
        int[] exit = getWarpExit(blockTarget);
        if(blockWarpActive && exit != null) {
            blockWarpActive = false;
            place(block, blockTarget, exit);
        }

        slideBlock();
        if(block[0] < HIDDEN) {
            moveTowards(block, blockTarget);
        }
    }

    private void checkBlockGoal() {
        int[] goalSpot = BLOCK_GOALS.get(level);
        if(goalSpot == null || block[0] != goalSpot[0] || block[1] != goalSpot[1]) {
            return;
        }

        blocksPlaced.add(level);
        addStamp(blocksPlaced.size() == BLOCK_GOALS.size() ? 69 : null);
    }

    private void slideBlock() {
        if(slideDirection == NO_DIRECTION || slideCooldown != 0) {
            return;
        }

        if(blockWalls[slideDirection]) {
            slideDirection = NO_DIRECTION;
            return;
        }

        blockTarget[0] += DIRECTIONS[slideDirection][0] * TILE_SIZE;
        blockTarget[1] += DIRECTIONS[slideDirection][1] * TILE_SIZE;
        slideCooldown = 3;
    }

    private void updateCountdown() {
        if(countdown <= 0) {
            return;
        }

        countdownFrame++;
        if(countdownFrame > 24) {
            countdownFrame = 0;
            countdown--;
        }
    }
}
