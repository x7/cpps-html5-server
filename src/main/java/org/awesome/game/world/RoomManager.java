package org.awesome.game.world;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.dto.Player;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class RoomManager {
    public static final String IGLOO_PREFIX = "igloo:";
    public static final String BACKYARD_PREFIX = "backyard:";

    // where players end up when Town is full as they log in
    private static final List<String> START_ROOMS = List.of("TownScene", "PlazaScene", "SnowFortsScene", "SkiVillageScene", "DocksScene", "BeachScene", "ForestScene", "CoveScene");

    private final JsonNode roomConfigs;
    private final Map<String, Room> rooms = new ConcurrentHashMap<>();
    private final Set<String> openIgloos = ConcurrentHashMap.newKeySet();
    private final Set<String> inGames = ConcurrentHashMap.newKeySet();
    private final Map<String, String> heldSpots = new ConcurrentHashMap<>();

    RoomManager(JsonNode roomConfigs) {
        this.roomConfigs = roomConfigs;
    }

    public Room getRoom(String roomName) {
        return rooms.get(roomName);
    }

    public Collection<Room> getRooms() {
        return rooms.values();
    }

    public synchronized Room getOrCreateRoom(String roomName) {
        Room existingRoom = rooms.get(roomName);
        if(existingRoom != null) {
            return existingRoom;
        }

        JsonNode roomConfig = roomConfigs.get(getConfigName(roomName));
        if(roomConfig == null) {
            Logger.log(LogType.WARN, "The room " + roomName + " does not exist in the config cannot create room");
            return null;
        }

        int[] spawn = { roomConfig.get("spawn_x").asInt(), roomConfig.get("spawn_y").asInt() };

        boolean solo = roomConfig.path("solo").asBoolean();
        boolean memberOnly = roomConfig.path("member_only").asBoolean();
        boolean construction = roomConfig.path("construction").asBoolean();

        return new Room(roomName, roomConfig.get("display_name").asText(), roomConfig.get("available").asBoolean(), solo, memberOnly, construction, roomConfig.get("max_players").asInt(), spawn, readPoints(roomConfig.path("door_spawns")));
    }

    static String getConfigName(String roomName) {
        if(isIgloo(roomName)) {
            return "IglooScene";
        }

        return isBackyard(roomName) ? "BackyardScene" : roomName;
    }

    static List<int[]> readPoints(JsonNode pointList) {
        List<int[]> points = new ArrayList<>();
        for(JsonNode point : pointList) {
            points.add(new int[] { point.get(0).asInt(), point.get(1).asInt() });
        }

        return points;
    }

    public static boolean isIgloo(String roomName) {
        return roomName.startsWith(IGLOO_PREFIX);
    }

    public static boolean isBackyard(String roomName) {
        return roomName.startsWith(BACKYARD_PREFIX);
    }

    public static boolean isPlayerRoom(String roomName) {
        return isIgloo(roomName) || isBackyard(roomName);
    }

    public static String getRoomOwner(String roomName) {
        return roomName.substring(roomName.indexOf(':') + 1);
    }

    public void keepSpot(String username) {
        inGames.add(username);
    }

    public void forgetSpot(String username) {
        inGames.remove(username);
        heldSpots.remove(username);
    }

    // holds a spot until they are in, null when the player has to stay where they are
    public synchronized Room findFreeRoom(Room room, String username) {
        Room freeRoom = canJoin(room, username) ? room : findStartRoom(username);
        if(freeRoom != null) {
            heldSpots.put(username, freeRoom.getRoomName());
        }

        return freeRoom;
    }

    private boolean canJoin(Room room, String username) {
        Room currentRoom = getPlayerRoom(username);
        boolean alreadyInside = currentRoom != null && currentRoom.getRoomName().equals(room.getRoomName());

        return alreadyInside || inGames.contains(username) || !isFull(room);
    }

    private Room findStartRoom(String username) {
        if(getPlayerRoom(username) != null) {
            return null;
        }

        return START_ROOMS.stream().map(this::getOrCreateRoom).filter(room -> room != null && room.isAvailable() && !isFull(room)).findFirst().orElse(null);
    }

    private boolean isFull(Room room) {
        String roomName = room.getRoomName();
        Room liveRoom = rooms.getOrDefault(roomName, room);
        long spots = heldSpots.values().stream().filter(roomName::equals).count();

        return liveRoom.getPlayers().size() + spots >= room.getMaxPlayers();
    }

    public synchronized Room addPlayer(Room room, Player player) {
        Room liveRoom = rooms.computeIfAbsent(room.getRoomName(), roomName -> room);
        liveRoom.addPlayer(player);
        forgetSpot(player.getUsername());

        return liveRoom;
    }

    public synchronized void removePlayer(Room room, Player player) {
        room.removePlayer(player);
        if(isPlayerRoom(room.getRoomName()) && room.getPlayers().isEmpty()) {
            rooms.remove(room.getRoomName(), room);
        }
    }

    public Room getPlayerRoom(String username) {
        for(Room room : rooms.values()) {
            if(room.getPlayer(username) != null) {
                return room;
            }
        }

        return null;
    }

    public Player getPlayer(String username) {
        Room room = getPlayerRoom(username);

        return room == null ? null : room.getPlayer(username);
    }

    public void setIglooOpen(String username, boolean open) {
        if(open) {
            openIgloos.add(username);
            return;
        }

        openIgloos.remove(username);
    }

    public List<Player> getOpenIglooOwners() {
        return openIgloos.stream().map(this::getPlayer).filter(Objects::nonNull).toList();
    }
}
