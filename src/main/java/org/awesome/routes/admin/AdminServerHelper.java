package org.awesome.routes.admin;

import org.awesome.database.operations.AdminOperations;
import org.awesome.database.operations.OnlineOperations;
import org.awesome.dto.OnlinePlayer;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Server;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public class AdminServerHelper {
    private static final String IN_GAME = "Playing a game";

    public static List<Map<String, Object>> getOnlinePlayers(GameWorld world) {
        List<Map<String, Object>> players = new ArrayList<>();
        Map<String, OnlinePlayer> onlinePlayers = OnlineOperations.getPlayers(world.getSchema());
        Map<String, Map<String, Object>> looks = AdminOperations.getLooks(world.getSchema(), onlinePlayers.keySet());
        for(OnlinePlayer onlinePlayer : onlinePlayers.values()) {
            Map<String, Object> player = looks.get(onlinePlayer.username().toLowerCase());
            if(player == null) {
                continue;
            }

            addLocation(world, onlinePlayer, player);
            players.add(player);
        }

        return players;
    }

    public static void addLocation(GameWorld world, OnlinePlayer onlinePlayer, Map<String, Object> player) {
        player.put("room", getRoomName(onlinePlayer));
        player.put("roomId", onlinePlayer.location());
        player.put("serverId", onlinePlayer.serverId());
        player.put("server", FriendManager.getServerName(world, onlinePlayer));
    }

    private static String getRoomName(OnlinePlayer onlinePlayer) {
        if(!onlinePlayer.roomName().isEmpty()) {
            return onlinePlayer.roomName();
        }

        return onlinePlayer.location().isEmpty() ? null : IN_GAME;
    }

    public static List<Map<String, Object>> getServers(GameWorld world) {
        List<Integer> runningPorts = OnlineOperations.getRunningPorts();

        return world.getServerManager().getServers().stream().map(server -> createServer(server, runningPorts)).toList();
    }

    private static Map<String, Object> createServer(Server server, List<Integer> runningPorts) {
        List<Integer> ports = runningPorts.stream().filter(server::isHostedOn).toList();

        return Map.of(
            "id", server.getId(),
            "name", server.getDisplayName(),
            "port", ports.isEmpty() ? server.getPort() : ports.get(0),
            "running", !ports.isEmpty(),
            "safeChat", server.isSafeChatOnly(),
            "maxPlayers", server.getMaxPlayers()
        );
    }
}
