package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.Player;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.List;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_IGLOO_LIST, old = true, modern = false, inServer = true)
public class GetIglooListPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        List<Map<String, String>> igloos = packet.server().getRoomManager().getOpenIglooOwners().stream().map(this::createIgloo).toList();
        packet.reply("igloo_list", Map.of("igloos", igloos));
    }

    private Map<String, String> createIgloo(Player owner) {
        return Map.of("username", owner.getUsername(), "displayName", owner.getDisplayName());
    }
}
