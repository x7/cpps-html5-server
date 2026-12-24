package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.mascots.MascotManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.IGNORE_ADD, old = true)
public class IgnoreAddPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend == null || friend.isSelf() || MascotManager.isMascot(friend.world(), friend.targetName())) {
            return;
        }

        FriendRemovePacket.removeFriend(friend);
        FriendOperations.addIgnore(friend.schema(), friend.userId(), friend.targetId());
        FriendOperations.takeRequest(friend.schema(), friend.userId(), friend.targetId());
        FriendOperations.takeRequest(friend.schema(), friend.targetId(), friend.userId());
        sendUpdate(friend, true);
    }

    static void sendUpdate(FriendPacket friend, boolean ignored) {
        Map<String, Object> player = FriendManager.createPlayer(friend.target());
        player.put("ignored", ignored);
        friend.reply("ignore_update", player);
    }
}
