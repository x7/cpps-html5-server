package org.awesome.game.anticheat.checks;

import org.awesome.dto.Player;
import org.awesome.game.anticheat.Check;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.awt.geom.Line2D;
import java.awt.geom.Point2D;
import java.util.Locale;

public class MovementCheck extends Check {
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
    private Player player;
    private Point2D position;
    private Point2D target;
    private double lastClock;

    public MovementCheck() {
        super("Movement", PacketTypes.WALK_DONE, 5);
    }

    @Override
    public boolean watches(PacketTypes type) {
        return type == PacketTypes.MOVEMENT || super.watches(type);
    }

    @Override
    protected String inspect(Packet packet) {
        Room room = packet.world().getServerManager().getPlayerRoom(packet.username());
        Double clock = packet.getDecimal("clock");
        boolean walkDone = packet.data().containsKey("time");
        Point2D claimed = walkDone ? readPoint(packet, "x", "y") : readPoint(packet, "fromX", "fromY");
        if(room == null || clock == null || claimed == null || !room.getRoomName().equals(packet.getText("currentRoom"))) {
            return null;
        }

        double seconds = clock / 1000;
        followPlayer(room.getPlayer(packet.username()), seconds);

        String problem = checkClock(seconds);
        if(problem == null && !RoomManager.isIgloo(room.getRoomName())) {
            problem = checkWalk(packet, room, claimed, seconds);
        }

        position = claimed;
        lastClock = seconds;
        if(!walkDone) {
            target = readPoint(packet, "x", "y");
        }

        return problem;
    }

    private static Point2D readPoint(Packet packet, String keyX, String keyY) {
        Double x = packet.getDecimal(keyX);
        Double y = packet.getDecimal(keyY);

        return x == null || y == null ? null : new Point2D.Double(x, y);
    }

    // every room join makes a new player at the room's spawn
    private void followPlayer(Player current, double seconds) {
        if(current == player) {
            return;
        }

        player = current;
        position = new Point2D.Double(current.getX(), current.getY());
        target = position;
        lastClock = seconds;
    }

    private String checkWalk(Packet packet, Room room, Point2D claimed, double seconds) {
        boolean skating = RINK.equals(room.getRoomName());
        double speed = skating ? SKATING_SPEED : getWalkSpeed(packet.world());
        double distance = position.distance(claimed);
        boolean moving = target != null && position.distance(target) > 1;
        double spare = skating && moving ? SLIDE_PIXELS : SPARE_PIXELS;
        double offPath = target == null ? distance : Line2D.ptSegDist(position.getX(), position.getY(), target.getX(), target.getY(), claimed.getX(), claimed.getY());
        if(offPath > spare) {
            return String.format(Locale.ROOT, "%.0f pixels away from where they should be", offPath);
        }

        double passed = seconds - lastClock;
        if(distance > speed * passed * (1 + TOLERANCE) + SPARE_PIXELS) {
            return String.format(Locale.ROOT, "too fast, walked %.0f pixels in %.1f seconds", distance, passed);
        }

        double walked = packet.getNumber("time", 0) / 1000.0;
        if(!skating && distance < speed * walked * (1 - TOLERANCE) - SPARE_PIXELS) {
            return String.format(Locale.ROOT, "too slow, walked %.0f pixels in %.1f seconds", distance, walked);
        }

        return null;
    }

    private static double getWalkSpeed(GameWorld world) {
        return world == GameWorld.OLD ? OLD_SPEED : MODERN_SPEED;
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
