package org.awesome.game.world;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.OnlineOperations;
import org.awesome.dto.OnlinePlayer;
import org.awesome.dto.Player;
import org.awesome.util.JsonUtil;
import org.awesome.util.PortHelper;

import java.util.Collection;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class ServerManager {
    private final GameWorld world;
    private final Map<String, Server> servers = new LinkedHashMap<>();
    private final Map<String, Server> playerServers = new ConcurrentHashMap<>();

    ServerManager(GameWorld world, String folder) {
        this.world = world;

        JsonNode roomConfigs = JsonUtil.readGameData(folder + "rooms.json");
        JsonUtil.readGameData(folder + "servers.json").properties().forEach(server -> {
            servers.put(server.getKey(), new Server(world, server.getKey(), server.getValue(), new RoomManager(roomConfigs)));
        });
    }

    public static boolean isPortUsed(int port) {
        for(GameWorld world : GameWorld.values()) {
            if(world.getServerManager().getServers().stream().anyMatch(server -> server.getPort() == port)) {
                return true;
            }
        }

        return false;
    }

    public Collection<Server> getServers() {
        return servers.values();
    }

    public Server getServer(String id) {
        return servers.get(id);
    }

    public List<Server> getHostedServers() {
        return servers.values().stream().filter(server -> server.isHostedOn(PortHelper.getPort())).toList();
    }

    public void addPlayer(Server server, String username) {
        playerServers.put(username.toLowerCase(), server);
        OnlineOperations.setServer(world.getSchema(), username, server.getId());
    }

    public void removePlayer(String username) {
        playerServers.remove(username.toLowerCase());
    }

    public boolean isFull(Server server) {
        return playerServers.values().stream().filter(server::equals).count() >= server.getMaxPlayers();
    }

    public Server getPlayerServer(String username) {
        return playerServers.get(username.toLowerCase());
    }

    public Room getPlayerRoom(String username) {
        Server server = getPlayerServer(username);

        return server == null ? null : server.getRoomManager().getPlayerRoom(username);
    }

    public List<Room> getRooms() {
        return servers.values().stream().flatMap(server -> server.getRoomManager().getRooms().stream()).toList();
    }

    public Player getPlayer(String username) {
        Room room = getPlayerRoom(username);

        return room == null ? null : room.getPlayer(username);
    }

    public List<Map<String, Object>> getServerList(Set<String> buddies) {
        Collection<OnlinePlayer> onlinePlayers = OnlineOperations.getPlayers(world.getSchema()).values();
        List<Integer> runningPorts = OnlineOperations.getRunningPorts();

        return servers.values().stream()
            .filter(server -> runningPorts.stream().anyMatch(server::isHostedOn))
            .map(server -> createListEntry(server, onlinePlayers, buddies))
            .toList();
    }

    private Map<String, Object> createListEntry(Server server, Collection<OnlinePlayer> onlinePlayers, Set<String> buddies) {
        List<OnlinePlayer> players = onlinePlayers.stream().filter(player -> server.getId().equals(player.serverId())).toList();
        boolean hasBuddy = players.stream().anyMatch(player -> buddies.contains(player.username().toLowerCase()));

        return server.toMap(players.size(), hasBuddy);
    }
}
