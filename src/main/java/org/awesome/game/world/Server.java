package org.awesome.game.world;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.PortHelper;

import java.util.Map;

public class Server {
    private static final int FULL_POPULATION = 6;

    private final GameWorld world;
    private final String id;
    private final String displayName;
    private final boolean safeChatOnly;
    private final int maxPlayers;
    private final int port;
    private final String address;
    private final RoomManager roomManager;

    public Server(GameWorld world, String id, JsonNode settings, RoomManager roomManager) {
        this.world = world;
        this.id = id;
        this.roomManager = roomManager;
        displayName = settings.get("display_name").asText();
        safeChatOnly = settings.get("safe_chat_only").asBoolean();
        maxPlayers = settings.get("max_players").asInt();
        port = settings.path("port").asInt(PortHelper.getDefaultPort());
        address = settings.path("address").asText("");
    }

    public GameWorld getWorld() {
        return world;
    }

    public String getId() {
        return id;
    }

    public String getDisplayName() {
        return displayName;
    }

    public boolean isSafeChatOnly() {
        return safeChatOnly;
    }

    public int getMaxPlayers() {
        return maxPlayers;
    }

    public int getPort() {
        return port;
    }

    public RoomManager getRoomManager() {
        return roomManager;
    }

    public String getTopic(String name) {
        return world.getTopic(id + "/" + name);
    }

    public boolean isHostedOn(int runningPort) {
        if(port == runningPort) {
            return true;
        }

        // a port that no server asks for replaces the default one
        return port == PortHelper.getDefaultPort() && !ServerManager.isPortUsed(runningPort);
    }

    public Map<String, Object> toMap(int playerCount, boolean hasBuddy) {
        return Map.of(
            "id", id,
            "name", displayName,
            "population", getPopulation(playerCount),
            "safeChat", safeChatOnly,
            "buddies", hasBuddy,
            "port", port == PortHelper.getDefaultPort() ? 0 : port,
            "address", address
        );
    }

    private int getPopulation(int playerCount) {
        if(playerCount >= maxPlayers) {
            return FULL_POPULATION;
        }

        return Math.max(1, (int) Math.ceil(playerCount * 5.0 / maxPlayers));
    }
}
