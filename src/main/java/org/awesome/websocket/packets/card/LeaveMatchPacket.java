package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.cardjitsu.CardMatchmaking;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.LEAVE_MATCH, old = true, inServer = true)
public class LeaveMatchPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        CardMatchmaking.leave(packet.server(), packet.username());
    }
}
