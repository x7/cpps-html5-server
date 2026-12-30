package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooLikeOperations;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.world.Room;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_IGLOO_LIKES, inServer = true)
public class GetIglooLikesPacket extends IglooLikePacket {
    @Override
    protected void handle(Packet packet, Room igloo, int layoutId) {
        packet.reply("igloo_likes", Map.of(
            "layoutId", layoutId,
            "likes", IglooLikeOperations.countLikes(packet.schema(), layoutId),
            "nextLike", IglooLikeOperations.getSecondsToNextLike(packet.schema(), packet.userId(), layoutId),
            "players", IglooLikeOperations.getPlayers(packet.schema(), layoutId).stream().map(FriendManager::createPlayer).toList()
        ));
    }
}
