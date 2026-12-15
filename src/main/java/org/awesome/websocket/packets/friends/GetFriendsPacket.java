package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.auth.PlayerPrincipal;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_FRIENDS, old = true, modern = true)
public class GetFriendsPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        PlayerPrincipal player = VerifyPacket.getPlayer(data);
        if(player == null) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        int userId = player.id();

        Map<String, Object> response = new HashMap<>();
        response.put("friends", FriendManager.getFriendList(world, userId));
        response.put("pending", FriendManager.getRequestList(world, userId));
        response.put("ignored", FriendManager.getIgnoreList(world, userId));
        messagingTemplate.convertAndSendToUser(world.getUser(VerifyPacket.getPacketUsername(data)), "/queue/friends", response);
    }
}
