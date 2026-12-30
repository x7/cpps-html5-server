package org.awesome.game.friends;

import org.awesome.database.operations.FriendOperations;
import org.awesome.database.operations.OnlineOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.FriendEntry;
import org.awesome.dto.OnlinePlayer;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Server;
import org.awesome.websocket.Messenger;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class FriendManager {
    public static final int MAX_FRIENDS = 100;

    public static void clearRequests(GameWorld world, String username) {
        if(world == GameWorld.MODERN) {
            return;
        }

        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        if(penguin != null) {
            FriendOperations.clearRequests(world.getSchema(), penguin.getId());
        }
    }

    public static boolean isOnline(GameWorld world, String username) {
        return isInServer(OnlineOperations.getPlayer(world.getSchema(), username));
    }

    public static boolean isInServer(OnlinePlayer player) {
        return player != null && player.serverId() != null;
    }

    public static List<Map<String, Object>> getFriendList(GameWorld world, int userId, String username) {
        Map<String, OnlinePlayer> onlinePlayers = OnlineOperations.getPlayers(world.getSchema());
        List<Map<String, Object>> friends = new ArrayList<>();
        for(FriendEntry entry : FriendOperations.getFriends(world.getSchema(), userId)) {
            Map<String, Object> friend = createFriend(world, entry.username(), findOnSameServer(onlinePlayers, username, entry.username()));
            friend.put("best", entry.best());
            friends.add(friend);
        }

        return friends;
    }

    public static List<Map<String, Object>> getRequestList(GameWorld world, int userId) {
        return createPlayers(world, FriendOperations.getRequests(world.getSchema(), userId));
    }

    public static List<Map<String, Object>> getIgnoreList(GameWorld world, int userId) {
        return createPlayers(world, FriendOperations.getIgnores(world.getSchema(), userId));
    }

    private static List<Map<String, Object>> createPlayers(GameWorld world, List<FriendEntry> entries) {
        return entries.stream().map(entry -> createPlayer(PenguinOperations.getPenguinByUsername(world.getSchema(), entry.username()))).toList();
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

    public static Map<String, Object> createFriend(GameWorld world, String viewerName, String username) {
        return createFriend(world, username, findOnSameServer(OnlineOperations.getPlayers(world.getSchema()), viewerName, username));
    }

    private static Map<String, Object> createFriend(GameWorld world, String username, OnlinePlayer onlinePlayer) {
        Map<String, Object> friend = createPlayer(PenguinOperations.getPenguinByUsername(world.getSchema(), username));
        friend.put("online", isInServer(onlinePlayer));
        if(isInServer(onlinePlayer) && !onlinePlayer.roomName().isEmpty()) {
            friend.put("room", onlinePlayer.location());
            friend.put("roomName", onlinePlayer.roomName());
        }

        return friend;
    }

    // friends on another server count as offline
    public static OnlinePlayer findOnSameServer(Map<String, OnlinePlayer> onlinePlayers, String viewerName, String username) {
        OnlinePlayer viewer = onlinePlayers.get(viewerName);
        OnlinePlayer player = onlinePlayers.get(username);
        if(!isInServer(viewer) || !isInServer(player) || !viewer.serverId().equals(player.serverId())) {
            return null;
        }

        return player;
    }

    public static String getServerName(GameWorld world, OnlinePlayer player) {
        Server server = player.serverId() == null ? null : world.getServerManager().getServer(player.serverId());

        return server == null ? "" : server.getDisplayName();
    }

    public static void notifyFriends(GameWorld world, String username) {
        sendStatus(world, username, true);
    }

    public static void notifyOffline(GameWorld world, String username) {
        sendStatus(world, username, false);
    }

    private static void sendStatus(GameWorld world, String username, boolean online) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        if(penguin == null) {
            return;
        }

        Map<String, OnlinePlayer> onlinePlayers = OnlineOperations.getPlayers(world.getSchema());
        Map<String, Object> status = createFriend(world, penguin.getUsername(), online ? onlinePlayers.get(penguin.getUsername()) : null);
        for(FriendEntry friend : FriendOperations.getPlayersWithFriend(world.getSchema(), penguin.getId())) {
            boolean sameServer = findOnSameServer(onlinePlayers, friend.username(), penguin.getUsername()) != null;
            if(sameServer == online && isInServer(onlinePlayers.get(friend.username()))) {
                Messenger.sendToPlayer(world, friend.username(), "friend_online", status);
            }
        }
    }
}
