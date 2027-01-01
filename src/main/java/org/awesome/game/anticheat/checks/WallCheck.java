package org.awesome.game.anticheat.checks;

import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomWalls;
import org.awesome.websocket.packets.Packet;

import java.awt.geom.Point2D;
import java.util.List;
import java.util.Locale;
import java.util.Map;

public class WallCheck extends WalkCheck {
    private static final int STEP = 2;
    private static final int WALL_DEPTH = 6;
    private static final int SLIDE_DEPTH = 60;
    private static final int RIDE_LEEWAY = 30;
    private static final String RINK = "IceRinkScene";
    // where the escalators drop players off
    private static final Map<String, List<Point2D>> RIDE_ENDS = Map.of(
        "BerryMallScene", List.of(new Point2D.Double(604, 350), new Point2D.Double(986, 709))
    );

    public WallCheck() {
        super("Walls", 5);
    }

    // five in one session is enough, no matter how far apart
    @Override
    protected boolean forgivesFlags() {
        return false;
    }

    @Override
    protected String checkStep(Packet packet, Room room, Point2D claimed) {
        if(isIglooRespawn(packet, room, claimed)) {
            return null;
        }

        Point2D wall = null;
        for(String mapName : room.getWallMaps()) {
            wall = RoomWalls.hasWalls(packet.world(), mapName) ? findWall(packet.world(), mapName, position, claimed) : null;
            if(wall == null) {
                return null;
            }
        }

        return wall == null ? null : String.format(Locale.ROOT, "walked through a wall in %s at %.0f, %.0f", room.getRoomName(), wall.getX(), wall.getY());
    }

    // the old game puts everyone on a new spot when the igloo changes
    private static boolean isIglooRespawn(Packet packet, Room room, Point2D claimed) {
        return room.getWallMaps().size() > 1 && claimed.equals(readPoint(packet, "x", "y")) && !isWalkDone(packet);
    }

    private static Point2D findWall(GameWorld world, String mapName, Point2D start, Point2D end) {
        if(RINK.equals(mapName)) {
            // they slide in curves, so only where they stopped counts
            return RoomWalls.isInsideWall(world, mapName, end.getX(), end.getY(), SLIDE_DEPTH) ? end : null;
        }

        if(RIDE_ENDS.getOrDefault(mapName, List.of()).stream().anyMatch(ride -> ride.distance(end) < RIDE_LEEWAY)) {
            return null;
        }

        return findWallBetween(world, mapName, start, end);
    }

    private static Point2D findWallBetween(GameWorld world, String mapName, Point2D start, Point2D end) {
        int steps = (int) Math.ceil(start.distance(end) / STEP);
        // some doors drop players off inside a wall
        boolean leftWall = false;
        for(int i = 0; i <= steps; i++) {
            double progress = steps == 0 ? 1 : (double) i / steps;
            double x = start.getX() + (end.getX() - start.getX()) * progress;
            double y = start.getY() + (end.getY() - start.getY()) * progress;
            boolean inWall = RoomWalls.isInsideWall(world, mapName, x, y, WALL_DEPTH);
            if(inWall && leftWall) {
                return new Point2D.Double(x, y);
            }

            leftWall = leftWall || !inWall;
        }

        return null;
    }
}
