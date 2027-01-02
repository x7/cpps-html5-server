package org.awesome.game.minigames.replay;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;
import org.awesome.util.SeededRandom;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

// same rules as beancountersGame.js, beancountersItems.js and beancountersHelper.js
public class BeansRun extends GameReplay {
    private static final JsonNode data = JsonUtil.readGameData("replays/beancounters.json");
    private static final List<String> colors = readColors(data.path("colors"));
    private static final String[] DIFFICULTIES = { "normal", "hard", "expert", "extreme" };
    private static final int STEPS_PER_SECOND = 24;
    private static final int HOLD_FRAME_LIMIT = 6;
    private static final int GROUNDED = 1000;
    private static final int LAST_LEVEL = 5;
    private static final int WIN_BONUS = 600;
    private static final int SHIELD_SECONDS = 15;
    private static final int FLIGHT_CATCH_FRAMES = 34;

    private final List<Item> items = new ArrayList<>();
    private final Deque<String> heldColors = new ArrayDeque<>();
    private final Set<String> hazardsOut = new HashSet<>();
    private SeededRandom random;
    private JsonNode levelData;
    private List<String> targetColors = List.of();
    private List<String> otherColors = List.of();
    private boolean candy;
    private int difficulty;
    private int level = 1;
    private int score;
    private int lives = 3;
    private int rightStacked;
    private int wrongStacked;
    private int maxBagDrops = 10;
    private int bagDropsLeft = 10;
    private int bagActivity = 10;
    private int maxAirborne = 1;
    private int airborne;
    private int spawnCount = 1;
    private int shieldCount;
    private int shieldTicks;
    private int fishCount;
    private int fishMax = 2;
    private int levelUpFrame;
    private int tryAgainFrame;
    private int penguinFrame = 1;
    private double penguinX;
    private boolean oneUpReady = true;
    private boolean shieldReady = true;
    private boolean shieldActive;
    private boolean lostLife;
    private boolean truckUnloaded;
    private boolean won;
    private boolean over;

    private static class Item {
        private final String type;
        private final JsonNode flight;
        private final int shiftX;
        private final String color;
        private final int hazardFrame;
        private int frame;

        private Item(String type, String flight, int shiftX, String color, int hazardFrame) {
            this.type = type;
            this.flight = data.path("flights").path(flight);
            this.shiftX = shiftX;
            this.color = color;
            this.hazardFrame = hazardFrame;
        }

        private boolean isBag() {
            return type.equals("bag");
        }

        private boolean isHazard() {
            return hazardFrame > 0;
        }

        private boolean hasLanded() {
            return isBag() && frame >= flight.path("landFrame").asInt();
        }
    }

    public BeansRun() {
        super(STEPS_PER_SECOND);
    }

    private static List<String> readColors(JsonNode names) {
        List<String> ret = new ArrayList<>();
        names.forEach(name -> ret.add(name.asText()));

        return ret;
    }

    @Override
    protected int findScore() {
        return won ? score + WIN_BONUS : score;
    }

    @Override
    protected void event(String name, JsonNode move) {
        if(name.equals("start") && random == null) {
            start(move.path(1).asInt() == 2, move.path(2).asInt(), move.path(3).asInt());
        }

        if(name.equals("throw") && random != null) {
            penguinX = move.path(1).asInt();
            throwBag();
        }
    }

    private void start(boolean isCandy, int picked, int seed) {
        candy = isCandy;
        difficulty = candy ? Math.clamp(picked, 1, 3) : 0;
        random = new SeededRandom(Math.clamp(seed, 1, Integer.MAX_VALUE - 1));
        loadLevel();
    }

    private void loadLevel() {
        levelData = data.path(DIFFICULTIES[difficulty]).path(level - 1);
        if(candy) {
            pickColors(levelData.path("colors").asText());
        }
    }

    private void pickColors(String set) {
        targetColors = pickTargets(set);
        List<String> unused = new ArrayList<>(colors);
        unused.removeAll(targetColors);

        otherColors = new ArrayList<>();
        while(otherColors.size() < targetColors.size() && !unused.isEmpty()) {
            otherColors.add(unused.remove((int) Math.floor(random.next() * unused.size())));
        }
    }

    private List<String> pickTargets(String set) {
        if(set.equals("monochrome")) {
            return List.of(colors.get((int) Math.ceil(random.next() * 11)));
        }

        JsonNode names = data.path("sets").path(set);

        return readColors(names.path(0).isArray() ? names.path((int) Math.ceil(random.next() * 5)) : names);
    }

    private boolean isRoundOver() {
        return levelUpFrame > 0 || won || over;
    }

    @Override
    protected void step(JsonNode input) {
        if(random == null) {
            return;
        }

        penguinX = Math.clamp(input.asInt(), 380, 1110);
        updateShield();
        if(penguinFrame > HOLD_FRAME_LIMIT && knockOut()) {
            return;
        }

        updateTryAgain();
        if(updateLevelUp()) {
            return;
        }

        if(!isRoundOver()) {
            spawnItems();
        }

        items.removeIf(item -> !updateItem(item));
    }

    private void updateShield() {
        if(!shieldActive) {
            return;
        }

        shieldTicks++;
        double timeLeft = SHIELD_SECONDS - Math.ceil((double) shieldTicks / STEPS_PER_SECOND);
        shieldActive = timeLeft > 0 && tryAgainFrame == 0 && levelUpFrame == 0;
    }

    private boolean knockOut() {
        if(lostLife || over) {
            return false;
        }

        lostLife = true;
        airborne = GROUNDED;
        loseLife();

        return over;
    }

    private void loseLife() {
        lives--;
        if(lives > 0) {
            tryAgainFrame = 1;
            return;
        }

        if(!over) {
            lives = 0;
            tryAgainFrame = 0;
            over = true;
        }
    }

    private void updateTryAgain() {
        if(tryAgainFrame == 0) {
            return;
        }

        tryAgainFrame++;
        if(tryAgainFrame < 93) {
            return;
        }

        tryAgainFrame = 0;
        penguinFrame = 1;
        heldColors.clear();
        lostLife = false;
        restartRound();
    }

    private void restartRound() {
        spawnCount = 1;
        airborne = 0;
        hazardsOut.clear();
        items.clear();
    }

    private boolean updateLevelUp() {
        if(truckUnloaded && levelUpFrame == 0 && !won) {
            truckUnloaded = false;
            if(level == LAST_LEVEL) {
                won = true;
                airborne = GROUNDED;

                return true;
            }

            levelUpFrame = 1;
        }

        if(levelUpFrame == 0) {
            return false;
        }

        airborne = GROUNDED;
        levelUpFrame++;
        if(levelUpFrame >= 89) {
            levelUpFrame = 0;
            nextLevel();
        }

        return false;
    }

    private void nextLevel() {
        if(bagActivity > 1) {
            bagActivity -= 3;
        }

        if(difficulty == 1 ? level > 2 : level != 2) {
            maxAirborne++;
        }

        level++;
        fishMax += 4;
        maxBagDrops += 10;
        rightStacked = 0;
        wrongStacked = 0;
        oneUpReady = true;
        shieldReady = true;
        shieldCount = 0;
        fishCount = 0;
        bagDropsLeft = maxBagDrops;
        truckUnloaded = false;
        restartRound();
        loadLevel();
    }

    private void spawnItems() {
        long chance = Math.round(random.next() * bagActivity);
        if(chance > 2 || penguinFrame > HOLD_FRAME_LIMIT || airborne >= maxAirborne) {
            return;
        }

        int roll = (int) Math.round(random.next() * (candy ? 8 : 7));
        if(roll <= 3) {
            spawn(new Item("bag", "bag" + roll, candy ? 15 : 0, candy ? pickBagColor() : "", 0));
        }

        if(roll == 4 && oneUpReady && level >= 3 && level % 2 == 1) {
            oneUpReady = false;
            spawn(new Item("oneup", "oneup", 0, "", 0));
        }

        if(roll == 8) {
            spawnShield();
        }

        spawnHazard(data.path("hazards").path(roll - 5));
        spawnCount++;
    }

    private void spawn(Item item) {
        items.add(item);
        airborne++;
    }

    private String pickBagColor() {
        if(random.next() <= 0.7) {
            return pick(targetColors);
        }

        return otherColors.isEmpty() ? "" : pick(otherColors);
    }

    private String pick(List<String> list) {
        return list.get((int) Math.floor(random.next() * list.size()));
    }

    private void spawnShield() {
        if(!shieldReady || level <= 1 || spawnCount <= shieldCount * 50) {
            return;
        }

        if(shieldCount >= levelData.path("shields").asInt()) {
            shieldReady = false;
            return;
        }

        if(!shieldActive) {
            shieldCount++;
            spawn(new Item("shield", "shield", 0, "", 0));
        }
    }

    private void spawnHazard(JsonNode hazard) {
        String type = hazard.path("type").asText();
        if(!hazard.isObject() || level < hazard.path("fromLevel").asInt() || hazardsOut.contains(type)) {
            return;
        }

        if(type.equals("fish") && fishCount > fishMax) {
            return;
        }

        fishCount += type.equals("fish") ? 1 : 0;
        spawn(new Item(type, type, 0, "", hazard.path("penguinFrame").asInt()));
        hazardsOut.add(type);
    }

    // false once the item is gone
    private boolean updateItem(Item item) {
        item.frame++;
        JsonNode path = item.flight.path("path");
        if(item.frame > path.size()) {
            lowerAirborne();
            hazardsOut.remove(item.type);

            return false;
        }

        JsonNode spot = path.get(item.frame - 1);
        if(canCatch(item, spot.path(0).asDouble() + item.shiftX, spot.path(1).asDouble()) && catchItem(item)) {
            lowerAirborne();
            return false;
        }

        if(item.hasLanded()) {
            dropBag();
            return false;
        }

        return true;
    }

    private void lowerAirborne() {
        airborne = Math.max(0, airborne - 1);
    }

    private boolean canCatch(Item item, double x, double y) {
        if(penguinFrame > HOLD_FRAME_LIMIT || isRoundOver() || item.frame <= 6) {
            return false;
        }

        return Math.abs(x - penguinX) < 90 && y > 600 && y < 820;
    }

    private boolean catchItem(Item item) {
        if(item.isHazard()) {
            hazardsOut.remove(item.type);
            penguinFrame = shieldActive ? penguinFrame : item.hazardFrame;

            return true;
        }

        if(item.isBag() && !item.hasLanded()) {
            penguinFrame++;
            heldColors.push(item.color);
            score += getPoints("caught");

            return true;
        }

        if(item.isBag() || item.frame >= FLIGHT_CATCH_FRAMES) {
            return false;
        }

        if(item.type.equals("oneup")) {
            lives++;
            return true;
        }

        shieldTicks = 0;
        shieldActive = true;

        return true;
    }

    private int getPoints(String name) {
        return (int) Math.ceil(levelData.path("points").path(name).asDouble());
    }

    private void dropBag() {
        if(levelUpFrame > 0 || airborne >= 500) {
            return;
        }

        lowerAirborne();
        if(!candy) {
            return;
        }

        bagDropsLeft--;
        if(bagDropsLeft == 0 && difficulty == 3) {
            bagDropsLeft = maxBagDrops;
            loseLife();
        }
    }

    private void throwBag() {
        boolean isAtPlatform = penguinX <= 460;
        boolean isAtTruck = candy && penguinX > 800 && penguinX <= 1140;
        if(isRoundOver() || tryAgainFrame > 0 || penguinFrame < 2 || penguinFrame > HOLD_FRAME_LIMIT || !isAtPlatform && !isAtTruck) {
            return;
        }

        penguinFrame--;
        String color = heldColors.isEmpty() ? "" : heldColors.pop();
        boolean isTarget = !candy || targetColors.contains(color);
        if(isAtTruck) {
            score += isTarget ? 0 : getPoints("wrongReturned");
            return;
        }

        if(!isTarget) {
            double penalty = levelData.path("points").path("wrongStacked").asDouble() * (1 + wrongStacked / 3);
            score = Math.max(0, score + (int) Math.ceil(penalty));
            wrongStacked++;

            return;
        }

        score += getPoints("stacked");
        rightStacked++;
        truckUnloaded |= rightStacked == levelData.path("bagsToUnload").asInt();
    }
}
