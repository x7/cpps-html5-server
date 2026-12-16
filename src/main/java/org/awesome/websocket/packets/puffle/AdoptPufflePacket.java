package org.awesome.websocket.packets.puffle;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.PenguinData;
import org.awesome.game.puffles.PuffleShop;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.ADOPT_PUFFLE, old = true, modern = false)
public class AdoptPufflePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        PenguinData penguin = packet.findPenguin();
        Integer type = packet.getNumber("type");
        if(penguin != null && type != null) {
            PuffleShop.adopt(packet, penguin, type);
        }
    }
}
