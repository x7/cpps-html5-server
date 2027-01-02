package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.Player;
import org.awesome.game.world.PenguinAnimations;
import org.awesome.game.world.Room;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.MOVEMENT, old = true, inServer = true)
public class MovementPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Room room = packet.server().getRoomManager().getRoom(packet.getText("currentRoom"));
        Player player = room == null ? null : room.getPlayer(packet.username());
        Double x = packet.getDecimal("x");
        Double y = packet.getDecimal("y");
        String pose = packet.getText("pose");
        if(player == null || x == null || y == null || !PenguinAnimations.POSES.contains(pose) || !hasStart(packet)) {
            return;
        }

        player.startWalk(packet.getDecimal("fromX"), packet.getDecimal("fromY"), packet.getDecimal("clock"));
        player.setX(x);
        player.setY(y);
        player.setPose(pose);
        player.setAnimation(null);

        Messenger.sendToRoom(packet.world(), room, "player_movement", Map.of(
            "x", player.getX(),
            "y", player.getY(),
            "pose", player.getPose(),
            "penguin", packet.playerInfo()
        ));
    }

    // MovementCheck can't follow a walk without these
    private static boolean hasStart(Packet packet) {
        return packet.getDecimal("fromX") != null && packet.getDecimal("fromY") != null && packet.getDecimal("clock") != null;
    }
}
