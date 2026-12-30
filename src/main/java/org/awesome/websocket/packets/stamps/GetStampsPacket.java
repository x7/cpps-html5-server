package org.awesome.websocket.packets.stamps;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.PinOperations;
import org.awesome.database.operations.StampOperations;
import org.awesome.dto.PenguinData;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_STAMPS, old = true)
public class GetStampsPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        String username = String.valueOf(packet.data().getOrDefault("target", packet.username()));
        PenguinData target = PenguinOperations.getPenguinByUsername(packet.schema(), username);
        if(target != null) {
            packet.reply("stamps", Map.of(
                "username", target.getUsername(),
                "stamps", StampOperations.getStamps(packet.schema(), target.getId()),
                "pins", PinOperations.getPlayerPins(packet.schema(), target.getId())
            ));
        }
    }
}
