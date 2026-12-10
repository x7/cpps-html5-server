package org.awesome.websocket.packets.igloo;

import io.jsonwebtoken.Claims;
import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.database.operations.IglooLayoutOperations;
import org.awesome.dto.FriendEntry;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_IGLOO_LIST, old = false, modern = true)
public class GetIglooMapListPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Claims jwt = VerifyPacket.getPacketClaims(data);
        if(jwt == null) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        String username = VerifyPacket.getPacketUsername(data);
        int userId = Integer.parseInt(jwt.get("user_id").toString());

        List<FriendEntry> friends = FriendOperations.getFriends(world.getSchema(), userId);
        Set<String> friendNames = new HashSet<>();
        for(FriendEntry friend : friends) {
            friendNames.add(friend.username());
        }

        Map<String, Object> response = new HashMap<>();
        response.put("igloos", getIgloos(world, friendNames));
        response.put("friends", getFriendIgloos(world, friends));
        response.put("likes", IglooLayoutOperations.getTotalLikes(world.getSchema(), userId));
        response.put("population", getPopulation(world, username));
        messagingTemplate.convertAndSendToUser(world.getUser(username), "/queue/igloo_list", response);
    }

    private List<Map<String, Object>> getIgloos(GameWorld world, Set<String> friendNames) {
        List<Map<String, Object>> igloos = new ArrayList<>();
        for(Map.Entry<String, Integer> entry : IglooLayoutOperations.getOpenIgloos(world.getSchema()).entrySet()) {
            Map<String, Object> igloo = createIgloo(world, entry.getKey(), entry.getValue());
            igloo.put("friend", friendNames.contains(entry.getKey()));
            igloos.add(igloo);
        }

        return igloos;
    }

    private List<Map<String, Object>> getFriendIgloos(GameWorld world, List<FriendEntry> friends) {
        List<Map<String, Object>> igloos = new ArrayList<>();
        for(FriendEntry friend : friends) {
            if(!FriendManager.isOnline(world, friend.username())) {
                continue;
            }

            Map<String, Object> igloo = createIgloo(world, friend.username(), IglooLayoutOperations.getTotalLikes(world.getSchema(), friend.id()));
            igloo.put("friend", true);
            igloo.put("best", friend.best());
            igloos.add(igloo);
        }

        return igloos;
    }

    private Map<String, Object> createIgloo(GameWorld world, String username, int likes) {
        Map<String, Object> igloo = new HashMap<>();
        igloo.put("name", username);
        igloo.put("likes", likes);
        igloo.put("population", getPopulation(world, username));

        return igloo;
    }

    private int getPopulation(GameWorld world, String username) {
        Room room = world.getRoomManager().getRoom(RoomManager.IGLOO_PREFIX + username);
        if(room == null) {
            return 0;
        }

        return room.getPlayersInRoom().size();
    }
}
