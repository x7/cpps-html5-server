package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.game.mascots.MascotMeetings;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.FRIEND_REMOVE, old = true)
public class FriendRemovePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend != null && !friend.isSelf()) {
            removeFriend(friend);
        }
    }

    static void removeFriend(FriendPacket friend) {
        if(FriendOperations.removeFriend(friend.schema(), friend.userId(), friend.targetId())) {
            // their card can still be open with the gift button on it
            MascotMeetings.meet(friend.world(), friend.username(), friend.targetName());
            friend.reply("friend_remove", Map.of("username", friend.targetName()));
            friend.sendToTarget("friend_remove", Map.of("username", friend.username()));
        }
    }
}
