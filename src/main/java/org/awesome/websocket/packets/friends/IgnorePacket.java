package org.awesome.websocket.packets.friends;

import org.awesome.database.operations.FriendOperations;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.mascots.MascotManager;
import org.awesome.websocket.packets.PacketHandler;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

public abstract class IgnorePacket implements PacketHandler {
    protected abstract boolean isAdding();

    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend == null || friend.isSelf()) {
            return;
        }

        int targetId = friend.target().getId();
        if(isAdding() && MascotManager.isMascot(friend.world(), friend.target().getUsername())) {
            return;
        }

        if(isAdding()) {
            FriendRemovePacket.removeFriend(friend, messagingTemplate);
            FriendOperations.addIgnore(friend.schema(), friend.userId(), targetId);
            FriendOperations.takeRequest(friend.schema(), friend.userId(), targetId);
        }

        if(!isAdding()) {
            FriendOperations.removeIgnore(friend.schema(), friend.userId(), targetId);
        }

        Map<String, Object> ret = FriendManager.createPlayer(friend.target());
        ret.put("ignored", isAdding());
        friend.send(messagingTemplate, friend.username(), "ignore_update", ret);
    }
}
