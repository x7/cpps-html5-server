package org.awesome.websocket.packets.puffle;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.puffles.PuffleShop;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.BUY_PUFFLE_CARE_ITEM, old = true, modern = false)
public class BuyPuffleCareItemPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        PuffleShop.buyCareItem(packet);
    }
}
