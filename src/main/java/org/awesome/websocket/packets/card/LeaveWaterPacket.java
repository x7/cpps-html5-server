package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.cardjitsu.water.WaterManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.LEAVE_WATER, old = true)
public class LeaveWaterPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        WaterManager.leave(packet.world(), packet.username());
    }
}
