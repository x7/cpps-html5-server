package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.mascots.MascotManager;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.FRIEND_REQUEST, old = true, modern = true)
public class FriendRequestPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend == null || friend.isSelf()) {
            return;
        }

        if(MascotManager.isMascot(friend.world(), friend.target().getUsername())) {
            return;
        }

        String target = friend.target().getUsername();
        boolean online = FriendManager.isOnline(friend.world(), target);
        if(!online && !FriendManager.keepsRequests(friend.world())) {
            return;
        }

        if(FriendOperations.isFriend(friend.schema(), friend.userId(), friend.target().getId())) {
            return;
        }

        if(FriendOperations.isIgnored(friend.schema(), friend.target().getId(), friend.userId()) || FriendOperations.isIgnored(friend.schema(), friend.userId(), friend.target().getId())) {
            return;
        }

        if(FriendOperations.countFriends(friend.schema(), friend.userId()) >= FriendManager.MAX_FRIENDS) {
            return;
        }

        if(!FriendOperations.addRequest(friend.schema(), friend.target().getId(), friend.userId()) || !online) {
            return;
        }

        PenguinData sender = PenguinOperations.getPenguinByUsername(friend.schema(), friend.username());
        friend.send(messagingTemplate, target, "friend_request", FriendManager.createPlayer(sender));
    }
}
