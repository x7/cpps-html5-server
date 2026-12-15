package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.world.Room;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.FIND_BUDDY, old = true)
public class FindBuddyPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend == null) {
            return;
        }

        String username = friend.target().getUsername();
        boolean friends = FriendOperations.isFriend(friend.schema(), friend.userId(), friend.target().getId());
        if(!friends || !FriendManager.isOnline(friend.world(), username)) {
            sendNotFound(friend, username, messagingTemplate);
            return;
        }

        String location = FriendManager.getLocation(friend.world(), username);
        Room room = friend.world().getRoomManager().getRoom(location);

        Map<String, Object> ret = new HashMap<>();
        ret.put("username", username);
        ret.put("location", location);
        ret.put("roomName", room == null ? "" : room.getDisplayName());
        friend.send(messagingTemplate, friend.username(), "find_buddy", ret);
    }

    private void sendNotFound(FriendPacket friend, String username, SimpMessagingTemplate messagingTemplate) {
        friend.send(messagingTemplate, friend.username(), "find_buddy", Map.of("username", username, "found", false));
    }
}
