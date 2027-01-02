package org.awesome.game.hockey;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JsonUtil;

import java.awt.geom.Rectangle2D;
import java.util.ArrayList;
import java.util.List;

// sizes of the rinks in the client, the stadium pitch works the same way
public record Rink(Rectangle2D puck, Rectangle2D leftNet, Rectangle2D rightNet, Rectangle2D area, List<Wall> walls) {
    private static final JsonNode rinks = JsonUtil.readGameData("rinks.json");

    public record Wall(double x, double y, double width, double height, double length) {
    }

    public static Rink find(GameWorld world, String roomName) {
        JsonNode data = rinks.path(world.getSchema()).path(roomName);
        if(data.isMissingNode()) {
            return null;
        }

        return new Rink(readBox(data.path("puck")), readBox(data.path("leftNet")), readBox(data.path("rightNet")), readBox(data.path("area")), readWalls(data.path("walls")));
    }

    private static Rectangle2D readBox(JsonNode box) {
        return new Rectangle2D.Double(box.path("x").asDouble(), box.path("y").asDouble(), box.path("width").asDouble(), box.path("height").asDouble());
    }

    private static List<Wall> readWalls(JsonNode corners) {
        List<Wall> walls = new ArrayList<>();
        for(int i = 0; i < corners.size(); i++) {
            JsonNode corner = corners.path(i);
            JsonNode next = corners.path((i + 1) % corners.size());
            double width = next.path(0).asDouble() - corner.path(0).asDouble();
            double height = next.path(1).asDouble() - corner.path(1).asDouble();
            walls.add(new Wall(corner.path(0).asDouble(), corner.path(1).asDouble(), width, height, Math.hypot(width, height)));
        }

        return walls;
    }
}
