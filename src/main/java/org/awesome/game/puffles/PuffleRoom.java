package org.awesome.game.puffles;

import org.awesome.dto.Player;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.websocket.Messenger;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class PuffleRoom {
    public static final PuffleRoom MODERN = new PuffleRoom(GameWorld.MODERN);
    public static final PuffleRoom OLD = new PuffleRoom(GameWorld.OLD);

    private final GameWorld world;
    private final Map<Integer, int[]> positions = new ConcurrentHashMap<>();

    private PuffleRoom(GameWorld world) {
        this.world = world;
    }

    public void movePuffle(String owner, int puffleId, int x, int y) {
        positions.put(puffleId, new int[] { x, y });
        send(owner, puffleId, "puffle_move", Map.of("x", x, "y", y));
    }

    public void forgetPosition(int puffleId) {
        positions.remove(puffleId);
    }

    public Map<String, Object> addPosition(Map<String, Object> puffle) {
        int[] position = positions.get((int) puffle.get("id"));
        if(position != null) {
            puffle.put("x", position[0]);
            puffle.put("y", position[1]);
        }

        return puffle;
    }

    public void send(String owner, int puffleId, String queue, Map<String, Object> details) {
        Room room = world.getServerManager().getPlayerRoom(owner);
        if(room == null) {
            return;
        }

        Map<String, Object> ownerMessage = new HashMap<>(details);
        ownerMessage.put("owner", owner);
        ownerMessage.put("puffle_id", puffleId);

        Map<String, Object> message = new HashMap<>(ownerMessage);
        message.remove("coins");
        for(Player player : room.getPlayers()) {
            String username = player.getUsername();
            Messenger.sendToPlayer(world, username, queue, username.equals(owner) ? ownerMessage : message);
        }
    }
}
