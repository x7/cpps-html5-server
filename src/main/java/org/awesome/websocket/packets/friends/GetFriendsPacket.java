package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_FRIENDS, old = true)
public class GetFriendsPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        GameWorld world = packet.world();
        packet.reply("friends", Map.of(
            "friends", FriendManager.getFriendList(world, packet.userId(), packet.username()),
            "pending", FriendManager.getRequestList(world, packet.userId()),
            "ignored", FriendManager.getIgnoreList(world, packet.userId())
        ));
    }
}
