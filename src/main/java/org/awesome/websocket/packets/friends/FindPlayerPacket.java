package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.FIND_PLAYER, old = false, modern = true)
public class FindPlayerPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        if(VerifyPacket.getPacketClaims(data) == null) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        String name = String.valueOf(data.get("target"));
        PenguinData target = PenguinOperations.getPenguinByUsername(world.getSchema(), name);

        String user = world.getUser(VerifyPacket.getPacketUsername(data));
        if(target == null) {
            messagingTemplate.convertAndSendToUser(user, "/queue/find_player", Map.of("playerId", 0, "name", name));
            return;
        }

        Map<String, Object> response = FriendManager.createPlayer(target);
        response.put("playerId", target.getId());
        messagingTemplate.convertAndSendToUser(user, "/queue/find_player", response);
    }
}
