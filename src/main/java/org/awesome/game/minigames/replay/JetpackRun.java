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
    private static final int TILES_PER_CELL = 6;
    private static final int PUFFLE_REACH = 8;
    private static final double TILES_PER_STEP = 0.5;
    private static final double SPARE_TILES = 4;

    private final Map<String, String> pickups = new HashMap<>();
    private int firstLevel;
    private int level;
    private int column;
    private int row;
    private double reach;
    private boolean flying;
    private boolean landed;
    private int coins;

    public JetpackRun() {
        super(STEPS_PER_SECOND);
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
    }

    private boolean isNearPad() {
        JsonNode data = levels.path(level - 1);

        return isNearCell(column, data.path("padColumn").asInt()) && isNearCell(row, data.path("padRow").asInt());
    }

    private static boolean isNearCell(int tile, int cell) {
        int first = cell * TILES_PER_CELL;

        return tile >= first - 1 && tile <= first + TILES_PER_CELL;
    }

    private void addSuperBonus() {
        if(landed && coins == 0 && firstLevel == 1 && level == LAST_LEVEL) {
            coins = SUPER_BONUS;
        }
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
    }

    private void pickUp(int pickupRow, int pickupColumn) {
        if(Math.abs(pickupRow - row) > PUFFLE_REACH || Math.abs(pickupColumn - column) > PUFFLE_REACH) {
            return;
        }

        String type = pickups.remove(pickupRow + "_" + pickupColumn);
        if(type == null) {
            return;
        }

        coins += PICKUP_COINS.getOrDefault(type, 0);
    }
}
