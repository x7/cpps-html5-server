package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.cardjitsu.fire.FireManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.LEAVE_FIRE, old = true)
public class LeaveFirePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        FireManager.leave(packet.world(), packet.username());
    }
}
