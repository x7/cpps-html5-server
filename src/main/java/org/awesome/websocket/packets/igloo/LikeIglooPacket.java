package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooLikeOperations;
import org.awesome.dto.Player;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.world.Room;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.LIKE_IGLOO, inServer = true)
public class LikeIglooPacket extends IglooLikePacket {
    @Override
    protected void handle(Packet packet, Room igloo, int layoutId) {
        if(!IglooLikeOperations.like(packet.schema(), packet.userId(), layoutId)) {
            return;
        }

        Map<String, Object> message = Map.of(
            "layoutId", layoutId,
            "likes", IglooLikeOperations.countLikes(packet.schema(), layoutId),
            "nextLike", IglooLikeOperations.getSecondsToNextLike(packet.schema(), packet.userId(), layoutId),
            "player", FriendManager.createPlayer(packet.findPenguin())
        );

        for(Player player : igloo.getPlayers()) {
            Messenger.sendToPlayer(packet.world(), player.getUsername(), "igloo_liked", message);
        }
    }
}
