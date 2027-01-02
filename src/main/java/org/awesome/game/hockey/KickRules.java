package org.awesome.game.hockey;

import org.awesome.dto.Player;
import org.awesome.game.anticheat.checks.MovementCheck;
import org.awesome.game.world.Room;
import org.awesome.websocket.packets.Packet;

import java.awt.geom.Line2D;
import java.awt.geom.Point2D;
import java.util.Locale;

// a kick happens when a walk passes the puck, and goes faster the further away the walk ends
public class KickRules {
    // from one corner of the room to the other
    private static final int TOP_SPEED = 300;
    private static final int HIT_SLOWNESS = 6;
    private static final int SPARE_SPEED = 2;

    public static String findProblem(Packet packet, Room room, PuckGame game) {
        Player player = room.getPlayer(packet.username());
        Double x = packet.getDecimal("x");
        Double y = packet.getDecimal("y");
        Integer speedX = packet.getNumber("speedX");
        Integer speedY = packet.getNumber("speedY");
        Double clock = packet.getDecimal("clock");
        if(player == null || x == null || y == null || speedX == null || speedY == null || clock == null) {
            return "sent a kick with missing data";
        }

        if(Math.hypot(speedX, speedY) > TOP_SPEED) {
            return String.format(Locale.ROOT, "kicked at speed %.0f, the most is %d", Math.hypot(speedX, speedY), TOP_SPEED);
        }

        if(!game.canBeAt(x, y)) {
            return String.format(Locale.ROOT, "kicked from %.0f, %.0f where it never was", x, y);
        }

        if(!reaches(packet, room, game, player, new Point2D.Double(x, y), clock)) {
            return String.format(Locale.ROOT, "kicked it at %.0f, %.0f without being near it", x, y);
        }

        if(isOff(speedX, player.getX() - x) || isOff(speedY, player.getY() - y)) {
            return String.format(Locale.ROOT, "kicked at speed %d, %d while walking to %.0f, %.0f", speedX, speedY, player.getX(), player.getY());
        }

        return null;
    }

    private static boolean reaches(Packet packet, Room room, PuckGame game, Player player, Point2D puck, double clock) {
        Player.WalkStart start = player.findWalkStart();
        if(start == null) {
            return false;
        }

        double size = Math.hypot(game.getRink().puck().getWidth(), game.getRink().puck().getHeight()) / 2;
        double offPath = Line2D.ptSegDist(start.x(), start.y(), player.getX(), player.getY(), puck.getX(), puck.getY());
        double seconds = (clock - start.clock()) / 1000;

        return offPath <= MovementCheck.getSparePixels(room) + size && puck.distance(start.x(), start.y()) <= MovementCheck.getMaxDistance(packet.world(), room, seconds) + size;
    }

    private static boolean isOff(int speed, double distance) {
        return Math.abs(speed - distance / HIT_SLOWNESS) > SPARE_SPEED;
    }
}
