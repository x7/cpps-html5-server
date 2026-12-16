package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.LEAVE_CARD, old = true)
public class LeaveCardPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        CardJitsuManager.leave(packet.world(), packet.username());
    }
}
