package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.mascots.MascotManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.FIND_PLAYER)
public class FindPlayerPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        String name = packet.getText("target");
        PenguinData target = PenguinOperations.getPenguinByUsername(packet.schema(), name);
        if(target == null || MascotManager.isMascot(packet.world(), target.getUsername())) {
            packet.reply("find_player", Map.of("playerId", 0, "name", name));
            return;
        }

        Map<String, Object> response = FriendManager.createPlayer(target);
        response.put("playerId", target.getId());
        packet.reply("find_player", response);
    }
}
