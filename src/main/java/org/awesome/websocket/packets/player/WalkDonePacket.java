package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.Player;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.WALK_DONE, old = true, inServer = true)
public class WalkDonePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Player player = packet.server().getRoomManager().getPlayer(packet.username());
        Double x = packet.getDecimal("x");
        Double y = packet.getDecimal("y");
        if(player == null || x == null || y == null) {
            return;
        }

        player.standAt(x, y);
    }
}
