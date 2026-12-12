package org.awesome.game.world;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class ServerManager {
    private static final Path DATA = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data");
    private static final int POPULATION_BARS = 5;
    private static final int FULL_POPULATION = 6;

    public static final ServerManager MODERN = new ServerManager(DATA.resolve("servers.json"));
    public static final ServerManager OLD = new ServerManager(DATA.resolve("old").resolve("servers.json"));

    private final Path serverConfig;
    private final Map<String, Server> servers = new LinkedHashMap<>();

    private ServerManager(Path serverConfig) {
        this.serverConfig = serverConfig;
    }

    private void loadServers() {
        if(!servers.isEmpty()) {
            return;
        }

        JsonNode config = JsonUtil.readJsonFile(serverConfig);
        if(config == null) {
            System.out.println("Servers config does not exist. Cannot load servers");
            return;
        }

        for(Map.Entry<String, JsonNode> entry : config.properties()) {
            JsonNode serverData = entry.getValue();
            String displayName = serverData.get("display_name").asText();
            boolean safeChatOnly = serverData.get("safe_chat_only").asBoolean();
            int maxPlayers = serverData.get("max_players").asInt();

            servers.put(entry.getKey(), new Server(entry.getKey(), displayName, safeChatOnly, maxPlayers));
        }
    }

    public Server getServer(String id) {
        loadServers();

        return servers.get(id);
    }

    // a player can only be on one server
    public void removePlayer(String username) {
        for(Server server : servers.values()) {
            server.removePlayer(username);
        }
    }

    public boolean isOnline(String username) {
        return getPlayerServer(username) != null;
    }

    public Server getPlayerServer(String username) {
        for(Server server : servers.values()) {
            if(server.hasPlayer(username)) {
                return server;
            }
        }

        return null;
    }

    public List<Map<String, Object>> getServerList(Set<String> buddies) {
        loadServers();

        List<Map<String, Object>> serverList = new ArrayList<>();
        for(Server server : servers.values()) {
            Map<String, Object> serverData = new HashMap<>();
            serverData.put("id", server.getId());
            serverData.put("name", server.getDisplayName());
            serverData.put("population", getPopulation(server));
            serverData.put("safeChat", server.isSafeChatOnly());
            serverData.put("buddies", hasBuddy(server, buddies));
            serverList.add(serverData);
        }

        return serverList;
    }

    private static boolean hasBuddy(Server server, Set<String> buddies) {
        for(String player : server.getPlayers()) {
            if(buddies.contains(player.toLowerCase())) {
                return true;
            }
        }

        return false;
    }

    // 1-5 bars like the original, 6 is full
    private static int getPopulation(Server server) {
        if(server.isFull()) {
            return FULL_POPULATION;
        }

        int bars = (int) Math.ceil(server.getPlayers().size() * (double) POPULATION_BARS / server.getMaxPlayers());

        return Math.max(1, bars);
    }
}
