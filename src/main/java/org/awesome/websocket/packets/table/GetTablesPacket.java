package org.awesome.websocket.packets.table;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.tables.TableManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_TABLES, old = true, inServer = true)
public class GetTablesPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        String room = packet.getText("room");
        packet.reply("get_tables", Map.of("room", room, "tables", TableManager.getTables(packet.server(), room)));
    }
}
