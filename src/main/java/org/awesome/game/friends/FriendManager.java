package org.awesome.game.friends;

import org.awesome.database.operations.FriendOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class FriendManager {
    public static final int MAX_FRIENDS = 100;
    private static final Map<String, Set<String>> requests = new ConcurrentHashMap<>();
    public static boolean hasFriends(GameWorld world) {
        return world == GameWorld.OLD;
    }

    public static void addRequest(String from, String to) {
        requests.computeIfAbsent(to.toLowerCase(), key -> ConcurrentHashMap.newKeySet()).add(from.toLowerCase());
    }

    public static boolean takeRequest(String from, String to) {
        Set<String> pending = requests.get(to.toLowerCase());

        return pending != null && pending.remove(from.toLowerCase());
    }

    public static void clearRequests(String username) {
        String name = username.toLowerCase();
        requests.remove(name);
        for(Set<String> pending : requests.values()) {
            pending.remove(name);
        }
    }

    public static boolean isOnline(GameWorld world, String username) {
        return world.getServerManager().isOnline(username);
    }

    public static List<Map<String, Object>> getFriendList(GameWorld world, int userId) {
        List<Map<String, Object>> ret = new ArrayList<>();
        for(String friend : FriendOperations.getFriends(world.getSchema(), userId)) {
            ret.add(createFriend(world, friend));
        }

        return ret;
    }

    public static Map<String, Object> createFriend(GameWorld world, String username) {
        Map<String, Object> friend = new HashMap<>();
        friend.put("username", username);
        friend.put("online", isOnline(world, username));

        return friend;
    }

    public static void notifyFriends(GameWorld world, String username, SimpMessagingTemplate messagingTemplate) {
        if(!hasFriends(world)) {
            return;
        }

        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        if(penguin == null) {
            return;
        }

        Map<String, Object> status = createFriend(world, penguin.getUsername());
        for(String friend : FriendOperations.getFriends(world.getSchema(), penguin.getId())) {
            if(isOnline(world, friend)) {
                messagingTemplate.convertAndSendToUser(world.getUser(friend), "/queue/friend_online", status);
            }
        }
    }
}
