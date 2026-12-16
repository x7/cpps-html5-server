package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.database.operations.OnlineOperations;
import org.awesome.dto.OnlinePlayer;
import org.awesome.game.friends.FriendManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.FIND_BUDDY, old = true)
public class FindBuddyPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend == null) {
            return;
        }

        String username = friend.targetName();
        boolean friends = FriendOperations.isFriend(friend.schema(), friend.userId(), friend.targetId());
        OnlinePlayer player = FriendManager.findOnSameServer(OnlineOperations.getPlayers(friend.schema()), friend.username(), username);
        if(!friends || player == null) {
            friend.reply("find_buddy", Map.of("username", username, "found", false));
            return;
        }

        friend.reply("find_buddy", Map.of("username", username, "location", player.location(), "roomName", player.roomName()));
    }
}
