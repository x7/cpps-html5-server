package org.awesome.game.minigames.replay;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.HashMap;
import java.util.Map;

// the flying itself stays in the client, this checks that every pickup is on the map and that the player could have got there
public class JetpackRun extends GameReplay {
    private static final JsonNode levels = JsonUtil.readGameData("replays/jetpack.json").path("levels");
    private static final int STEPS_PER_SECOND = 24;
    private static final int LAST_LEVEL = 5;
    private static final int SUPER_BONUS = 1000;
    private static final int MAX_FUEL_BONUS = 75;
    private static final Map<String, Integer> PICKUP_COINS = Map.of("coin", 1, "bigCoin", 10);
    private static final int ALL_FUEL = 26;
    private static final int ALL_LIVES = 4;
    private static final int COINS_FOR_STAMP = 650;
    private static final Map<Integer, Integer> FUEL_STAMPS = Map.of(1, 38, 2, 41, 3, 42, 4, 43, 5, 44);
    private static final int CRASH_LEVEL = 3;
    private static final int CRASH_CELL = 3;
    private static final int TILES_PER_CELL = 6;
    private static final int PUFFLE_REACH = 8;
    private static final double TILES_PER_STEP = 0.5;
    private static final double SPARE_TILES = 4;

    private final boolean puffle;
    private final Map<String, String> pickups = new HashMap<>();
    private int firstLevel;
    private int level;
    private int column;
    private int row;
    private double reach;
    private boolean flying;
    private boolean landed;
    private boolean leftPad;
    private int coins;
    private int coinsCollected;
    private int coinsBeforeLevel;
    private int fuelLeft;
    private int fuelCollected;
    private int livesCollected;

    public JetpackRun(boolean puffle) {
        super(STEPS_PER_SECOND);
        this.puffle = puffle;
        addStamp(puffle ? 202 : null);
    }

    @Override
    protected int findScore() {
        // crashing in the first level pays the coins twice, like the original
        return level == 1 && !flying && !landed ? coins * 2 : coins;
    }

    @Override
    protected void event(String name, JsonNode move) {
        int value = move.path(1).asInt();
        switch(name) {
            case "level" -> startLevel(value);
            case "pickup" -> pickUp(value, move.path(2).asInt());
            case "fuel" -> endLevel(value);
            case "superBonus" -> addSuperBonus();
            default -> { }
        }
    }

    private void endLevel(int fuelBonus) {
        if(!flying) {
            return;
        }

        flying = false;
        landed = isNearPad();
        coins += landed ? Math.clamp(fuelBonus, 0, MAX_FUEL_BONUS) : 0;
        coinsBeforeLevel = coins;
        earnCoinStamp();
        if(isAcePilot()) {
            addStamp(50);
            addStamp(46);
        }
    }

    private void earnCoinStamp() {
        // the puffle compares the wrong totals in the last level, like the original
        boolean isPuffleStamp = puffle && level == LAST_LEVEL && coinsCollected == coinsBeforeLevel;
        addStamp(coins >= COINS_FOR_STAMP || isPuffleStamp ? 46 : null);
    }

    private boolean isNearPad() {
        JsonNode data = levels.path(level - 1);

        return isNearCell(column, data.path("padColumn").asInt()) && isNearCell(row, data.path("padRow").asInt());
    }

    private void checkPlace() {
        JsonNode data = levels.path(level - 1);
        int startCell = data.path("startColumn").asInt() / TILES_PER_CELL;
        boolean isNearStart = isNearCell(column, startCell) && isNearCell(row, data.path("startRow").asInt() / TILES_PER_CELL);
        leftPad |= column != data.path("startColumn").asInt() || row != data.path("startRow").asInt();
        addStamp(leftPad && isNearStart && startCell <= 1 ? 37 : null);
        addStamp(level == LAST_LEVEL && isNearPad() ? 39 : null);
        addStamp(level == CRASH_LEVEL && isNearCell(column, CRASH_CELL) ? 40 : null);
    }

    private static boolean isNearCell(int tile, int cell) {
        int first = cell * TILES_PER_CELL;

        return tile >= first - 1 && tile <= first + TILES_PER_CELL;
    }

    private void addSuperBonus() {
        if(isAcePilot()) {
            coins = SUPER_BONUS;
        }
    }

    private boolean isAcePilot() {
        return landed && coins == 0 && firstLevel == 1 && level == LAST_LEVEL;
    }

    private void startLevel(int number) {
        boolean isNext = level == 0 ? number >= 1 : landed && number == level + 1;
        if(!isNext || number > LAST_LEVEL) {
            return;
        }

        level = number;
        firstLevel = firstLevel == 0 ? number : firstLevel;
        flying = true;
        landed = false;
        leftPad = false;
        fuelLeft = levels.path(level - 1).path("pickups").path("fuel").size();
        reach = SPARE_TILES;

        JsonNode data = levels.path(level - 1);
        column = data.path("startColumn").asInt();
        row = data.path("startRow").asInt();
        pickups.clear();
        data.path("pickups").fields().forEachRemaining(entry -> entry.getValue().forEach(spot -> pickups.put(spot.asText(), entry.getKey())));
    }

    @Override
    protected void step(JsonNode input) {
        int distance = Math.max(Math.abs(input.path(0).asInt() - column), Math.abs(input.path(1).asInt() - row));
        reach += TILES_PER_STEP;
        if(distance > reach) {
            return;
        }

        reach -= distance;
        column = input.path(0).asInt();
        row = input.path(1).asInt();
        if(flying) {
            checkPlace();
        }
    }

    private void pickUp(int pickupRow, int pickupColumn) {
        if(Math.abs(pickupRow - row) > PUFFLE_REACH || Math.abs(pickupColumn - column) > PUFFLE_REACH) {
            return;
        }

        String type = pickups.remove(pickupRow + "_" + pickupColumn);
        if(type == null) {
            return;
        }

        int amount = PICKUP_COINS.getOrDefault(type, 0);
        coins += amount;
        coinsCollected += amount;
        switch(type) {
            case "fuel" -> countFuel();
            case "life" -> countLife();
            default -> countCoins();
        }
    }

    private void countCoins() {
        earnCoinStamp();
        addStamp(puffle && coinsCollected >= 200 ? 203 : null);
        addStamp(puffle && coinsCollected >= 450 ? 204 : null);
    }

    private void countFuel() {
        fuelLeft--;
        fuelCollected++;
        addStamp(48);
        addStamp(puffle ? 205 : null);
        addStamp(fuelLeft == 0 ? FUEL_STAMPS.get(level) : null);
        addStamp(level == LAST_LEVEL && fuelCollected == ALL_FUEL ? 47 : null);
    }

    private void countLife() {
        livesCollected++;
        addStamp(livesCollected == 2 ? 45 : null);
        addStamp(livesCollected == ALL_LIVES ? 49 : null);
    }
}
