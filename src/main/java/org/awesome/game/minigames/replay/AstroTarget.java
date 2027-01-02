package org.awesome.game.minigames.replay;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.Map;

class AstroTarget {
    static final JsonNode data = JsonUtil.readGameData("replays/astrobarrier.json");
    private static final double SCALE = 0.7;
    private static final int LAST_BLOCK_FRAME = 18;
    private static final Map<String, Integer> TURRET_FRAMES = Map.of("up", 1, "right", 2, "down", 3, "left", 4);
    private static final int[][] TURRET_DIRECTIONS = { { 0, -1 }, { 1, 0 }, { 0, 1 }, { -1, 0 } };

    final String type;
    private final JsonNode target;
    private final String art;
    private final boolean moving;
    private final double angle;
    private int[] direction = TURRET_DIRECTIONS[0];
    private int shotAngle;
    private int pathTick = 1;
    double x;
    double y;
    int frame = 1;
    private int shownFrame = 1;
    boolean hit;
    boolean stopped;
    boolean opening;
    boolean destroyed;
    boolean visible = true;

    AstroTarget(JsonNode target) {
        this.target = target;
        type = target.path("type").asText();
        art = target.path("art").asText();
        moving = target.has("path") || target.has("circle");
        angle = target.path("angle").asInt();
        x = target.path("x").asDouble();
        y = target.path("y").asDouble();
        if(moving) {
            followPath();
        }
    }

    boolean is(String name) {
        return type.equals(name);
    }

    void aim(String name) {
        frame = TURRET_FRAMES.get(name);
        direction = TURRET_DIRECTIONS[frame - 1];
        shotAngle = (frame - 1) * 90;
        shownFrame = frame;
    }

    int getShotAngle() {
        return shotAngle;
    }

    void moveShot(double[] shot) {
        shot[0] += direction[0] * 30;
        shot[1] += direction[1] * 30;
    }

    void follow(String move, int shipX) {
        switch(move) {
            case "followShip" -> x = shipX;
            case "followShipDown" -> y = shipX + 120;
            case "circle" -> {
                x = 300 - StrictMath.sin(shipX / 40.0) * 35;
                y = 200 + StrictMath.cos(shipX / 40.0) * 100;
            }
            default -> { }
        }
    }

    // a target that was just hit keeps its old size until the next step
    void animate() {
        playFrame();
        shownFrame = frame;
    }

    private void playFrame() {
        if(moving && !stopped) {
            pathTick = pathTick % getPathTicks() + 1;
            followPath();
            return;
        }

        if(is("orangeBlock") && opening && frame < LAST_BLOCK_FRAME) {
            frame++;
        }

        if(is("secret")) {
            frame = Math.min(frame + 1, opening ? 20 : 13);
            visible = frame < 20;
        }
    }

    private int getPathTicks() {
        JsonNode path = target.path("path");

        return target.has("circle") ? target.path("circle").path("ticks").asInt() : path.get(path.size() - 1).path("tick").asInt();
    }

    private void followPath() {
        int tick = Math.min(pathTick, getPathTicks());
        if(target.has("circle")) {
            followCircle(target.path("circle"), tick);
            return;
        }

        JsonNode path = target.path("path");
        int next = 0;
        while(tick > path.get(next).path("tick").asInt()) {
            next++;
        }

        JsonNode from = path.get(Math.max(next, 1) - 1);
        JsonNode to = path.get(Math.max(next, 1));
        int start = from.path("tick").asInt();
        double progress = (double) (tick - start) / (to.path("tick").asInt() - start);
        x = between(from.path("x").asDouble(), to.path("x").asDouble(), progress);
        y = between(from.path("y").asDouble(), to.path("y").asDouble(), progress);
    }

    private void followCircle(JsonNode circle, int tick) {
        double progress = (double) (tick - 1) / (circle.path("ticks").asInt() - 1);
        double turned = circle.path("andBack").asBoolean() ? 1 - Math.abs(progress * 2 - 1) : progress;
        double turn = between(circle.path("from").asDouble(), circle.path("to").asDouble(), turned) * (Math.PI / 180);
        x = circle.path("x").asDouble() + StrictMath.cos(turn) * circle.path("radius").asDouble();
        y = circle.path("y").asDouble() + StrictMath.sin(turn) * circle.path("radius").asDouble();
    }

    private static double between(double from, double to, double progress) {
        return (to - from) * progress + from;
    }

    boolean canBeHit(boolean byTurret) {
        return switch(type) {
            case "yellow" -> !hit;
            case "orangeBlock" -> frame < LAST_BLOCK_FRAME;
            case "turret" -> !destroyed && !byTurret;
            case "secret", "train" -> false;
            default -> true;
        };
    }

    SpriteBounds getBounds() {
        return getBounds(art, shownFrame, x, y, angle);
    }

    static SpriteBounds getBounds(String art, int frame, double x, double y, double angle) {
        JsonNode size = data.path("sizes").path(art).path(frame - 1);

        return SpriteBounds.of(484.1 + x * 1.4, 78.8 + y * 1.4, size.path(0).asInt() * SCALE, size.path(1).asInt() * SCALE, angle);
    }
}
