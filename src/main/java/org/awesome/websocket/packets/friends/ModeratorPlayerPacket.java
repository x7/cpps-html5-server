package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.MODERATOR_PLAYER, old = true)
public class ModeratorPlayerPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend != null && PenguinOperations.isModerator(friend.schema(), friend.username())) {
            friend.reply("moderator_player", Map.of("id", friend.targetId()));
        }
    }
}
