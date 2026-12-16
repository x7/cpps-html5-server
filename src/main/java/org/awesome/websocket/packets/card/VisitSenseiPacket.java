package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.cardjitsu.SenseiVisits;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.VISIT_SENSEI, old = true, inServer = true)
public class VisitSenseiPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        SenseiVisits.start(packet.server(), packet.username());
    }
}
