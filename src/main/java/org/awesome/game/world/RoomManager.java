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

    private final JsonNode roomConfigs;
    private final Map<String, Room> rooms = new ConcurrentHashMap<>();
    private final Set<String> openIgloos = ConcurrentHashMap.newKeySet();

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

        return new Room(roomName, roomConfig.get("display_name").asText(), roomConfig.get("available").asBoolean(), solo, memberOnly, construction, spawn, readPoints(roomConfig.path("door_spawns")));
    }

    private static String getConfigName(String roomName) {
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

    public synchronized Room addPlayer(Room room, Player player) {
        Room liveRoom = rooms.computeIfAbsent(room.getRoomName(), roomName -> room);
        liveRoom.addPlayer(player);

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
