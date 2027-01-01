package org.awesome.websocket.packets.hockey;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.world.Puck;
import org.awesome.game.world.Room;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Set;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PUCK_MOVE, old = true, inServer = true)
public class PuckMovePacket implements PacketHandler {
    private static final Set<String> ROOMS = Set.of("IceRinkScene", "StadiumScene");

    @Override
    public void handle(Packet packet) {
        Room room = packet.server().getRoomManager().getPlayerRoom(packet.username());
        if(room == null || !ROOMS.contains(room.getRoomName())) {
            return;
        }

        Integer x = packet.getNumber("x");
        Integer y = packet.getNumber("y");
        Integer speedX = packet.getNumber("speedX");
        Integer speedY = packet.getNumber("speedY");
        if(x == null || y == null || speedX == null || speedY == null) {
            return;
        }

        Puck puck = new Puck(room.getRoomName(), x, y, speedX, speedY, System.currentTimeMillis(), packet.playerInfo());
        room.setPuck(puck);
        Messenger.sendToRoom(packet.world(), room, "puck_move", puck.toMap());
    }
}
