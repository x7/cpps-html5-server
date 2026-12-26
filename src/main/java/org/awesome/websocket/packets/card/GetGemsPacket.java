package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.cardjitsu.NinjaGems;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_GEMS, old = true)
public class GetGemsPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        PenguinData target = PenguinOperations.getPenguinByUsername(packet.schema(), packet.getText("target"));
        if(target != null) {
            packet.reply("gems", Map.of("username", target.getUsername(), "gems", NinjaGems.getGems(packet.schema(), target.getId())));
        }
    }
}
