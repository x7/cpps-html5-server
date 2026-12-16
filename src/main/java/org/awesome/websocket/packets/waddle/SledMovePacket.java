package org.awesome.websocket.packets.waddle;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.SLED_MOVE, old = true, inServer = true)
public class SledMovePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        WaddleManager.sendMove(packet.world(), packet.username(), packet.data());
    }
}
