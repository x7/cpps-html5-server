package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooLikeOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.mascots.MascotMeetings;
import org.awesome.game.world.Room;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.util.List;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_IGLOO_LIKES, inServer = true)
public class GetIglooLikesPacket extends IglooLikePacket {
    @Override
    protected void handle(Packet packet, Room igloo, int layoutId) {
        List<PenguinData> players = IglooLikeOperations.getPlayers(packet.schema(), layoutId);
        // their card opens from the likes
        players.forEach(player -> MascotMeetings.meet(packet.world(), packet.username(), player.getUsername()));

        packet.reply("igloo_likes", Map.of(
            "layoutId", layoutId,
            "likes", IglooLikeOperations.countLikes(packet.schema(), layoutId),
            "nextLike", IglooLikeOperations.getSecondsToNextLike(packet.schema(), packet.userId(), layoutId),
            "players", players.stream().map(FriendManager::createPlayer).toList()
        ));
    }
}
