package org.awesome.game.friends;

import org.awesome.database.operations.FriendOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.FriendEntry;
import org.awesome.dto.PenguinData;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.Server;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class FriendManager {
    public static final int MAX_FRIENDS = 100;

    public static boolean keepsRequests(GameWorld world) {
        return world == GameWorld.MODERN;
    }

    public static void clearRequests(GameWorld world, String username) {
        if(keepsRequests(world)) {
            return;
        }

        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        if(penguin == null) {
            return;
        }

        FriendOperations.clearRequests(world.getSchema(), penguin.getId());
    }

    public static boolean isOnline(GameWorld world, String username) {
        return world.getServerManager().isOnline(username);
    }

    public static List<Map<String, Object>> getFriendList(GameWorld world, int userId) {
        List<Map<String, Object>> ret = new ArrayList<>();
        for(FriendEntry entry : FriendOperations.getFriends(world.getSchema(), userId)) {
            Map<String, Object> friend = createFriend(world, entry.username());
            friend.put("best", entry.best());
            ret.add(friend);
        }

        return ret;
    }

    public static List<Map<String, Object>> getRequestList(GameWorld world, int userId) {
        return createPlayers(world, FriendOperations.getRequests(world.getSchema(), userId));
    }

    public static List<Map<String, Object>> getIgnoreList(GameWorld world, int userId) {
        return createPlayers(world, FriendOperations.getIgnores(world.getSchema(), userId));
    }

    private static List<Map<String, Object>> createPlayers(GameWorld world, List<FriendEntry> entries) {
        List<Map<String, Object>> ret = new ArrayList<>();
        for(FriendEntry entry : entries) {
            ret.add(createPlayer(PenguinOperations.getPenguinByUsername(world.getSchema(), entry.username())));
        }

        return ret;
    }

    public static Map<String, Object> createPlayer(PenguinData penguin) {
        Map<String, Object> player = new HashMap<>();
        player.put("id", penguin.getId());
        player.put("username", penguin.getUsername());
        player.put("displayName", penguin.getDisplayName());
        player.put("color", penguin.getColor());
        player.put("member", penguin.isMember());
        player.put("membershipBadge", penguin.getMembershipBadge());
        player.put("items", penguin.getItems());

        return player;
    }

    public static Map<String, Object> createFriend(GameWorld world, String username) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        Map<String, Object> friend = createPlayer(penguin);
        Server server = world.getServerManager().getPlayerServer(username);
        friend.put("online", server != null);
        if(server == null) {
            return friend;
        }

        friend.put("server", server.getId());
        Room room = world.getRoomManager().getRoomByPlayerUsername(username);
        if(room != null) {
            friend.put("room", room.getRoomName());
            friend.put("roomName", room.getDisplayName());
        }

        return friend;
    }

    public static String getLocation(GameWorld world, String username) {
        Room room = world.getRoomManager().getRoomByPlayerUsername(username);
        if(room != null) {
            return room.getRoomName();
        }

        if(CardJitsuManager.isPlaying(world, username)) {
            return "card";
        }

        if(WaddleManager.isSledding(world, username)) {
            return "sled";
        }

        int game = MinigameManager.getGameId(world, username);

        return game == 0 ? "" : String.valueOf(game);
    }

    public static void notifyFriends(GameWorld world, String username, SimpMessagingTemplate messagingTemplate) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        if(penguin == null) {
            return;
        }

        Map<String, Object> status = createFriend(world, penguin.getUsername());
        for(FriendEntry friend : FriendOperations.getFriends(world.getSchema(), penguin.getId())) {
            if(isOnline(world, friend.username())) {
                messagingTemplate.convertAndSendToUser(world.getUser(friend.username()), "/queue/friend_online", status);
            }
        }
    }

    public static void notifyRoomChange(GameWorld world, String username, SimpMessagingTemplate messagingTemplate) {
        if(world != GameWorld.MODERN) {
            return;
        }

        notifyFriends(world, username, messagingTemplate);
    }
}
