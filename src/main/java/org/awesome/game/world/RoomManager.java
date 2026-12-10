package org.awesome.game.world;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.dto.Player;
import org.awesome.util.JsonUtil;
import org.awesome.util.file.FileHelper;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class RoomManager {
    private static final Path DATA = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data");

    public static final RoomManager MODERN = new RoomManager(DATA.resolve("rooms.json"));
    public static final RoomManager OLD = new RoomManager(DATA.resolve("old").resolve("rooms.json"));

    public static final String IGLOO_PREFIX = "igloo:";
    public static final String BACKYARD_PREFIX = "backyard:";
    private static final Map<String, String> PLAYER_ROOM_CONFIGS = Map.of(
            IGLOO_PREFIX, "IglooScene",
            BACKYARD_PREFIX, "BackyardScene"
    );

    private final Path roomConfig;
    private JsonNode roomConfigCache = null;
    private final Map<String, Room> rooms = new ConcurrentHashMap<>();
    private final Set<String> openIgloos = ConcurrentHashMap.newKeySet();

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

        String prefix = getRoomPrefix(roomName);
        String configName = prefix == null ? roomName : PLAYER_ROOM_CONFIGS.get(prefix);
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

    public static boolean isBackyard(String roomName) {
        return roomName.startsWith(BACKYARD_PREFIX);
    }

    public static String getRoomPrefix(String roomName) {
        for(String prefix : PLAYER_ROOM_CONFIGS.keySet()) {
            if(roomName.startsWith(prefix)) {
                return prefix;
            }
        }

        return null;
    }

    public static String getRoomOwner(String roomName) {
        return roomName.substring(getRoomPrefix(roomName).length());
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
        if(getRoomPrefix(room.getRoomName()) != null && room.getPlayersInRoom().isEmpty()) {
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

    public void setIglooOpen(String username, boolean open) {
        if(!open) {
            openIgloos.remove(username);
            return;
        }

        openIgloos.add(username);
    }

    public List<String> getOpenIgloos() {
        List<String> igloos = new ArrayList<>();
        for(String username : openIgloos) {
            if(getPlayer(username) != null) {
                igloos.add(username);
            }
        }

        return igloos;
    }

    public Map<String, Room> getAllRooms() {
        return rooms;
    }
}
