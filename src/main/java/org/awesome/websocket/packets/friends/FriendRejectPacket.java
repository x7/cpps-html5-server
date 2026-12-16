package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.FRIEND_REJECT)
public class FriendRejectPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend != null) {
            FriendOperations.takeRequest(friend.schema(), friend.userId(), friend.targetId());
        }
    }
}
