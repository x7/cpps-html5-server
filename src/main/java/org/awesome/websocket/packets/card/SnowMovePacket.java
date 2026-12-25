package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.cardjitsu.snow.SnowManager;
import org.awesome.game.cardjitsu.snow.SnowTile;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.SNOW_MOVE)
public class SnowMovePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        SnowTile tile = new SnowTile(packet.getNumber("x", -1), packet.getNumber("y", -1));
        SnowManager.choose(packet.world(), packet.username(), packet.getText("choice"), packet.getNumber("value", 0), tile);
    }
}
