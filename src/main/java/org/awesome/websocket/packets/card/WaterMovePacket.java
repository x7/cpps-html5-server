package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.cardjitsu.water.WaterManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.WATER_MOVE, old = true)
public class WaterMovePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        WaterManager.choose(packet.world(), packet.username(), packet.getText("choice"), packet.getNumber("value", -1));
    }
}
