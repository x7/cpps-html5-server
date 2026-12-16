package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.cardjitsu.fire.FireManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.FIRE_READY, old = true)
public class FireReadyPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        FireManager.ready(packet.world(), packet.username());
    }
}
