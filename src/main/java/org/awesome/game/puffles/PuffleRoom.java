package org.awesome.game.puffles;

import org.awesome.dto.Player;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;

public class PuffleRoom {
    public static Map<String, Object> createMessage(String owner, int puffleId) {
        Map<String, Object> ret = new HashMap<>();
        ret.put("owner", owner);
        ret.put("puffle_id", puffleId);

        return ret;
    }

    public static void sendToRoom(GameWorld world, String owner, String queue, Map<String, Object> message, SimpMessagingTemplate messagingTemplate) {
        Room room = world.getRoomManager().getRoomByPlayerUsername(owner);
        if(room == null) {
            return;
        }

        Object coins = message.remove("coins");
        for(Player player : room.getPlayersInRoom()) {
            Map<String, Object> ret = message;
            if(coins != null && player.getUsername().equals(owner)) {
                ret = new HashMap<>(message);
                ret.put("coins", coins);
            }

            messagingTemplate.convertAndSendToUser(world.getUser(player.getUsername()), queue, ret);
        }
    }

    public static int clamp(int value, int min) {
        return Math.max(min, Math.min(100, value));
    }
}
