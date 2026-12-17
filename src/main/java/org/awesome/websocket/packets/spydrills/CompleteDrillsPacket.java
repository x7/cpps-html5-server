package org.awesome.websocket.packets.spydrills;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.spydrills.SpyDrills;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.COMPLETE_DRILLS, old = true, inServer = true)
public class CompleteDrillsPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        if(SpyDrills.isPlaying(packet.world(), packet.username())) {
            SpyDrills.completeChallenge(packet.world(), packet.username(), packet.userId());
        }
    }
}
