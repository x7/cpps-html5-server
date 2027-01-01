package org.awesome.websocket.packets.redemption;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.redemption.RedemptionPuffles;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.NAME_REDEMPTION_PUFFLE, old = true)
public class NameRedemptionPufflePacket implements PacketHandler {
    private static final String REDEMPTION_PUFFLE = "redemption_puffle";

    @Override
    public void handle(Packet packet) {
        Integer kind = packet.getNumber("kind");
        PenguinData penguin = packet.findPenguin();
        if(kind == null || penguin == null || !(packet.data().get("name") instanceof String name)) {
            return;
        }

        ErrorKey error = RedemptionPuffles.adopt(packet.world(), penguin, kind, name.trim());
        if(error != null) {
            packet.reply(REDEMPTION_PUFFLE, Map.of("success", false, "errorKey", error.getKey()));
            return;
        }

        packet.reply(REDEMPTION_PUFFLE, Map.of("success", true));
    }
}
