package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.friends.FriendManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_PLAYER, old = true, modern = false)
public class GetPlayerPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend != null) {
            friend.reply("player", FriendManager.createPlayer(friend.target()));
        }
    }
}
