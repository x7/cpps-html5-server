package org.awesome.websocket.packets.stamps;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.StampOperations;
import org.awesome.dto.PenguinData;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_STAMPBOOK_COVER, old = true)
public class GetStampbookCoverPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        String username = String.valueOf(packet.data().getOrDefault("target", packet.username()));
        PenguinData target = PenguinOperations.getPenguinByUsername(packet.schema(), username);
        if(target == null) {
            return;
        }

        Map<String, Object> cover = new HashMap<>(StampOperations.getCover(packet.schema(), target.getId()));
        cover.put("username", target.getUsername());
        packet.reply("stampbook_cover", cover);
    }
}
