package org.awesome.websocket.packets.igloo;

import io.jsonwebtoken.Claims;
import org.awesome.database.operations.IglooOperations;
import org.awesome.dto.Player;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

public abstract class IglooUpdatePacket implements PacketHandler {
    private static final String QUEUE = "/queue/igloo_update";

    protected abstract boolean apply(GameWorld world, int userId, Map<String, Object> data);

    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Claims jwt = VerifyPacket.getPacketClaims(data);
        if(jwt == null) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        int userId = Integer.parseInt(jwt.get("user_id").toString());
        if(!apply(world, userId, data)) {
            return;
        }

        broadcast(world, VerifyPacket.getPacketUsername(data), messagingTemplate);
    }

    protected static Integer getInt(Map<String, Object> data, String key) {
        if(data.get(key) instanceof Number number) {
            return number.intValue();
        }

        return null;
    }

    private void broadcast(GameWorld world, String owner, SimpMessagingTemplate messagingTemplate) {
        Room room = world.getRoomManager().getRoom(RoomManager.IGLOO_PREFIX + owner);
        if(room == null) {
            return;
        }

        Map<String, Object> response = Map.of("owner", owner, "igloo", IglooOperations.getIgloo(world.getSchema(), owner));
        for(Player player : room.getPlayersInRoom()) {
            messagingTemplate.convertAndSendToUser(world.getUser(player.getUsername()), QUEUE, response);
        }
    }
}
