package org.awesome.websocket.packets.puffle;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.puffles.PuffleManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PUFFLE_WALK, old = true, modern = false)
public class PuffleWalkPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        if(packet.isTrue("walking")) {
            PuffleManager.startWalking(packet);
            return;
        }

        PuffleManager.stopWalking(packet);
    }
}
