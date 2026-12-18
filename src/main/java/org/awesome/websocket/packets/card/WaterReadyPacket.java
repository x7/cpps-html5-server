package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.cardjitsu.water.WaterManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.WATER_READY, old = true)
public class WaterReadyPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        WaterManager.ready(packet.world(), packet.username());
    }
}
