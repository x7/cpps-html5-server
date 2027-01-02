package org.awesome.game.anticheat.checks;

import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.websocket.packets.Packet;

import java.awt.geom.Line2D;
import java.awt.geom.Point2D;
import java.util.Locale;

public class MovementCheck extends WalkCheck {
    // pixels per second
    private static final double MODERN_SPEED = 180;
    private static final double OLD_SPEED = 192;
    private static final double SKATING_SPEED = 330;
    private static final double TOLERANCE = 0.25;
    private static final double SPARE_PIXELS = 30;
    // how far a turn on the ice can slide off the line
    private static final double SLIDE_PIXELS = 180;
    // a frozen connection is dropped after 30 seconds
    private static final double MAX_LAG = 30;
    private static final String RINK = "IceRinkScene";

    private final long startedAt = System.nanoTime();
    private Double clockStart;
    private Point2D target;
    private double lastClock;

    public MovementCheck() {
        super("Movement", 5);
    }

    @Override
    protected void onSpawn(Packet packet) {
        target = position;
        lastClock = readClock(packet);
    }

    @Override
    protected String checkStep(Packet packet, Room room, Point2D claimed) {
        double seconds = readClock(packet);
        String problem = checkClock(seconds);
        if(problem == null && !RoomManager.isIgloo(room.getRoomName())) {
            problem = checkWalk(packet, room, claimed, seconds);
        }

        lastClock = seconds;
        if(!isWalkDone(packet)) {
            target = readPoint(packet, "x", "y");
        }

        return problem;
    }

    private static double readClock(Packet packet) {
        return packet.getDecimal("clock") / 1000;
    }

    private String checkWalk(Packet packet, Room room, Point2D claimed, double seconds) {
        boolean skating = isSkating(room);
        double distance = position.distance(claimed);
        boolean moving = target != null && position.distance(target) > 1;
        double spare = moving ? getSparePixels(room) : SPARE_PIXELS;
        double offPath = target == null ? distance : Line2D.ptSegDist(position.getX(), position.getY(), target.getX(), target.getY(), claimed.getX(), claimed.getY());
        if(offPath > spare) {
            return String.format(Locale.ROOT, "%.0f pixels away from where they should be", offPath);
        }

        double passed = seconds - lastClock;
        if(distance > getMaxDistance(packet.world(), room, passed)) {
            return String.format(Locale.ROOT, "too fast, walked %.0f pixels in %.1f seconds", distance, passed);
        }

        double walked = packet.getNumber("time", 0) / 1000.0;
        if(!skating && distance < getSpeed(packet.world(), room) * walked * (1 - TOLERANCE) - SPARE_PIXELS) {
            return String.format(Locale.ROOT, "too slow, walked %.0f pixels in %.1f seconds", distance, walked);
        }

        return null;
    }

    private static boolean isSkating(Room room) {
        return RINK.equals(room.getRoomName());
    }

    private static double getSpeed(GameWorld world, Room room) {
        if(isSkating(room)) {
            return SKATING_SPEED;
        }

        return world == GameWorld.OLD ? OLD_SPEED : MODERN_SPEED;
    }

    public static double getMaxDistance(GameWorld world, Room room, double seconds) {
        return getSpeed(world, room) * seconds * (1 + TOLERANCE) + SPARE_PIXELS;
    }

    // how far they can be off the line they walk on
    public static double getSparePixels(Room room) {
        return isSkating(room) ? SLIDE_PIXELS : SPARE_PIXELS;
    }

    // lag makes the game clock look late, only a sped up game gets ahead of the server
    private String checkClock(double clock) {
        double start = clock - (System.nanoTime() - startedAt) / 1e9;
        if(clockStart == null) {
            clockStart = start;
        }

        double ahead = start - clockStart;
        if(ahead <= MAX_LAG) {
            return null;
        }

        clockStart = start;

        return String.format(Locale.ROOT, "game is running too fast, %.0f seconds ahead", ahead);
    }
}
