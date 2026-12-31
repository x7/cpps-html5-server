package org.awesome.game.waddles;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

// plays the same race as sledracingGame.js, both have to stay in step
public class SledRun {
    private static final JsonNode hillData = JsonUtil.readGameData("sled_hills.json");
    private static final double FRAME_DURATION = 1000.0 / 24;
    private static final int MAX_SPEED = 20;
    private static final int BOOST_SPEED = 60;
    private static final int GRAVITY = 2;
    private static final double SPEED_DECAY = 0.95;
    private static final int STEP = 20;
    private static final int LAST_LANE = 180;
    private static final int ROWS_PER_TILE = 10;
    private static final int HILL_END = 18000;
    private static final String LOWER_GROUND = "abcdefgh";
    private static final char LEVEL = '.';
    private static final char FINISH = 'F';

    private final List<String> ground = new ArrayList<>();
    private int frame;
    private double time;
    private double speed;
    private long x;
    private long y;
    private double height;
    private double fallSpeed;
    private boolean jumping;
    private boolean crashed;
    private boolean finished;
    private boolean stopped;
    private boolean cheated;
    private String action;

    public SledRun(int waddleId, int seat) {
        for(JsonNode tile : hillData.path("hills").path(String.valueOf(waddleId))) {
            addTile(hillData.path("tiles").path(tile.asText()));
        }

        x = (4 - seat) * 40L;
    }

    private void addTile(JsonNode rows) {
        if(rows.isEmpty()) {
            ground.addAll(Collections.nCopies(ROWS_PER_TILE, ""));
            return;
        }

        rows.forEach(row -> ground.add(row.asText()));
    }

    public boolean hasCheated() {
        return cheated;
    }

    public boolean hasFinished() {
        return stopped && !cheated;
    }

    public String play(Object code, double reportedY, double reportedTime, double secondsPassed) {
        if(cheated) {
            return null;
        }

        String problem = findProblem(code, reportedY, reportedTime, secondsPassed);
        cheated = problem != null;

        return problem;
    }

    public String finish(double secondsPassed) {
        if(cheated) {
            return null;
        }

        advance((int) (secondsPassed * 1000 / FRAME_DURATION));
        cheated = !stopped;

        return stopped ? null : "claimed the finish line, %.0f%% down the hill".formatted(100.0 * y / HILL_END);
    }

    private String findProblem(Object code, double reportedY, double reportedTime, double secondsPassed) {
        if(reportedTime > secondsPassed * 1000) {
            return "%.1f seconds ahead of the race".formatted(reportedTime / 1000 - secondsPassed);
        }

        int target = (int) Math.round(reportedTime / FRAME_DURATION);
        if(target < frame) {
            return "went back in time";
        }

        advance(target);
        if(y != reportedY) {
            return "sled is at %d but they claimed %.0f".formatted(y, reportedY);
        }

        if(code instanceof Number lane) {
            return turn(lane.longValue()) ? null : "impossible turn to " + lane;
        }

        return code != null && code.equals(action) ? null : "claimed " + code + " but it didn't happen";
    }

    private boolean turn(long lane) {
        boolean possible = lane == x || lane == Math.min(LAST_LANE, x + STEP) || lane == Math.max(0, x - STEP);
        if(!possible || crashed || jumping || stopped) {
            return false;
        }

        x = lane;

        return true;
    }

    private void advance(int target) {
        while(frame < target && !stopped) {
            frame++;
            moveSled();
        }
    }

    private void moveSled() {
        double lastTime = time;
        time += FRAME_DURATION;
        action = null;
        speed = getSpeed();
        if(stopped) {
            return;
        }

        y = Math.round(y + (time - lastTime) / 40 * speed);
        touchGround(getGround());
    }

    private double getSpeed() {
        if(finished) {
            double finishSpeed = speed * 0.75;
            stopped = finishSpeed < 1;

            return stopped ? 0 : finishSpeed;
        }

        if(crashed) {
            double crashSpeed = speed * 0.9;
            crashed = crashSpeed >= 1;

            return crashed ? crashSpeed : 0;
        }

        return speed < MAX_SPEED ? Math.min(speed + GRAVITY, MAX_SPEED) : Math.max(speed * SPEED_DECAY, MAX_SPEED);
    }

    private char getGround() {
        if(y > HILL_END) {
            return FINISH;
        }

        int row = (int) Math.round(y / 20.0);
        int column = (int) Math.round(x / 20.0);
        if(row >= ground.size() || column >= ground.get(row).length()) {
            return LEVEL;
        }

        return ground.get(row).charAt(column);
    }

    private void touchGround(char tile) {
        switch(tile) {
            case FINISH -> hitFinish();
            case 'X' -> hitObstacle();
            case 'I' -> {
                speed = BOOST_SPEED;
                action = "boost";
            }
            default -> followGround(getGroundHeight(tile));
        }
    }

    private void hitFinish() {
        if(!finished) {
            action = "finish";
        }

        finished = true;
    }

    private void hitObstacle() {
        if(crashed) {
            return;
        }

        speed = MAX_SPEED;
        crashed = true;
        action = "crash";
    }

    private void followGround(int groundHeight) {
        if(height <= groundHeight) {
            jumping = false;
            fallSpeed = 0;
            height = groundHeight;
            return;
        }

        if(!jumping) {
            action = "jump";
        }

        jumping = true;
        fallSpeed += GRAVITY;
        height -= fallSpeed;
    }

    private static int getGroundHeight(char tile) {
        if(tile == LEVEL) {
            return 0;
        }

        int lower = LOWER_GROUND.indexOf(tile);

        return (lower >= 0 ? -(lower + 1) : Character.getNumericValue(tile)) * 10;
    }
}
