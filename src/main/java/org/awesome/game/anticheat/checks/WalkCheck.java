package org.awesome.game.anticheat.checks;

import org.awesome.dto.Player;
import org.awesome.game.anticheat.Check;
import org.awesome.game.world.Room;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.awt.geom.Point2D;

// follows where a player is from the room spawn on
abstract class WalkCheck extends Check {
    protected Point2D position;
    private Player player;

    protected WalkCheck(String name, int maxFlags) {
        super(name, PacketTypes.WALK_DONE, maxFlags);
    }

    protected abstract String checkStep(Packet packet, Room room, Point2D claimed);

    // every room join makes a new player at the room's spawn
    protected void onSpawn(Packet packet) {
    }

    @Override
    public boolean watches(PacketTypes type) {
        return type == PacketTypes.MOVEMENT || super.watches(type);
    }

    @Override
    protected String inspect(Packet packet) {
        Room room = packet.world().getServerManager().getPlayerRoom(packet.username());
        Point2D claimed = isWalkDone(packet) ? readPoint(packet, "x", "y") : readPoint(packet, "fromX", "fromY");
        if(room == null || packet.getDecimal("clock") == null || claimed == null || !room.getRoomName().equals(packet.getText("currentRoom"))) {
            return null;
        }

        Player current = room.getPlayer(packet.username());
        if(current != player) {
            player = current;
            position = new Point2D.Double(current.getX(), current.getY());
            onSpawn(packet);
        }

        String problem = checkStep(packet, room, claimed);
        position = claimed;

        return problem;
    }

    protected static boolean isWalkDone(Packet packet) {
        return packet.data().containsKey("time");
    }

    protected static Point2D readPoint(Packet packet, String keyX, String keyY) {
        Double x = packet.getDecimal(keyX);
        Double y = packet.getDecimal(keyY);

        return x == null || y == null ? null : new Point2D.Double(x, y);
    }
}
