package org.awesome.websocket.packets.minigames;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.EARN_STAMP, old = true)
public class EarnStampPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Integer stampId = packet.getNumber("stamp_id");
        if(stampId != null) {
            MinigameManager.earnStamp(packet.world(), packet.username(), stampId);
            packet.world().getStampManager().onClaim(packet.world(), packet.username(), stampId);
        }
    }
}
