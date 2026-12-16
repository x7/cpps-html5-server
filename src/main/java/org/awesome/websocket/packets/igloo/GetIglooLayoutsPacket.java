package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_IGLOO_LAYOUTS)
public class GetIglooLayoutsPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        IglooLayoutPacket.sendLayouts(packet);
    }
}
