package org.awesome.game.world;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.dto.Player;
import org.awesome.util.JsonUtil;
import org.awesome.util.file.FileHelper;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class RoomManager {
    private static final Path DATA = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data");

    public static final RoomManager MODERN = new RoomManager(DATA.resolve("rooms.json"));
    public static final RoomManager OLD = new RoomManager(DATA.resolve("old").resolve("rooms.json"));

    public static final String IGLOO_PREFIX = "igloo:";
    private static final String IGLOO_CONFIG = "IglooScene";

    private final Path roomConfig;
    private JsonNode roomConfigCache = null;
    private final Map<String, Room> rooms = new ConcurrentHashMap<>();

    private RoomManager(Path roomConfig) {
        this.roomConfig = roomConfig;
    }

    public synchronized void addRoom(String roomName) {
        if(rooms.containsKey(roomName)) {
            return;
        }

        // Read room config
        if(roomConfigCache == null) {
            if(!FileHelper.doesFileExist(roomConfig)) {
                System.out.println("Rooms config does not exist. Cannot create rooms");
                return;
            }

            roomConfigCache = JsonUtil.readJsonFile(roomConfig);
        }

        String configName = isIgloo(roomName) ? IGLOO_CONFIG : roomName;
        JsonNode roomData = roomConfigCache.get(configName);
        if(roomData == null) {
            System.out.println("The room " + roomName + " does not exist in the config cannot create room");
            return;
        }

        String displayName = roomData.get("display_name").asText();
        boolean available = roomData.get("available").asBoolean();
        int maxPlayers = roomData.get("max_players").asInt();
        int spawnX = roomData.get("spawn_x").asInt();
        int spawnY = roomData.get("spawn_y").asInt();

        List<int[]> doorSpawns = new ArrayList<>();
        for(JsonNode door : roomData.path("door_spawns")) {
            doorSpawns.add(new int[] { door.get(0).asInt(), door.get(1).asInt() });
        }

        Room room = new Room(roomName, displayName, available, maxPlayers, spawnX, spawnY, doorSpawns);
        rooms.put(roomName, room);
    }

    public static boolean isIgloo(String roomName) {
        return roomName.startsWith(IGLOO_PREFIX);
    }

    public static String getIglooOwner(String roomName) {
        return roomName.substring(IGLOO_PREFIX.length());
    }

    public Room getRoom(String roomName) {
        if(!rooms.containsKey(roomName)) {
            return null;
        }

        return rooms.get(roomName);
    }

    public synchronized Room addPlayer(Room room, Player player) {
        Room live = rooms.computeIfAbsent(room.getRoomName(), name -> room);
        live.addPlayer(player);

        return live;
    }

    public synchronized void removePlayer(Room room, Player player) {
        room.removePlayer(player);
        if(isIgloo(room.getRoomName()) && room.getPlayersInRoom().isEmpty()) {
            rooms.remove(room.getRoomName(), room);
        }
    }

    public Room getRoomByPlayerUsername(String username) {
        if(rooms.isEmpty()) {
            return null;
        }

        Room room = null;
        for(Room room1 : rooms.values()) {
            if(room1.getPlayerByUsername(username) == null) {
                continue;
            }

            room = room1;
        }

        return room;
    }

    public Player getPlayer(String username) {
        Room room = getRoomByPlayerUsername(username);
        if(room == null) {
            return null;
        }

        return room.getPlayerByUsername(username);
    }

    public Map<String, Room> getAllRooms() {
        return rooms;
    }
}
