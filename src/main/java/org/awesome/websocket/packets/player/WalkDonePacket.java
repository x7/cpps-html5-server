package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.Player;
import org.awesome.game.world.Room;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.WALK_DONE, old = true, inServer = true)
public class WalkDonePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Room room = packet.server().getRoomManager().getRoom(packet.getText("currentRoom"));
        Player player = room == null ? null : room.getPlayer(packet.username());
        Double x = packet.getDecimal("x");
        Double y = packet.getDecimal("y");
        if(player == null || x == null || y == null) {
            return;
        }

        player.standAt(x, y);
    }
}
