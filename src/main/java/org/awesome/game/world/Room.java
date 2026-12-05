package org.awesome.game.world;

import org.awesome.dto.Player;

import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class Room {
    private final Set<Player> playersInRoom = ConcurrentHashMap.newKeySet();
    private final String roomName;
    private final String displayName;
    private final boolean available;
    private final int maxPlayers;
    private final int spawnX;
    private final int spawnY;
    private final List<int[]> doorSpawns;

    public Room(String roomName, String displayName, boolean available, int maxPlayers, int spawnX, int spawnY, List<int[]> doorSpawns) {
        this.roomName = roomName;
        this.displayName = displayName;
        this.available = available;
        this.maxPlayers = maxPlayers;
        this.spawnX = spawnX;
        this.spawnY = spawnY;
        this.doorSpawns = doorSpawns;
    }

    public String getRoomName() {
        return roomName;
    }

    public String getDisplayName() {
        return displayName;
    }

    public boolean isAvailable() {
        return available;
    }

    public int getMaxPlayers() {
        return maxPlayers;
    }

    public int getSpawnX() {
        return spawnX;
    }

    public int getSpawnY() {
        return spawnY;
    }

    public int[] getSpawn(Integer x, Integer y) {
        if(x == null || y == null) {
            return new int[] { spawnX, spawnY };
        }

        for(int[] door : doorSpawns) {
            if(door[0] == x && door[1] == y) {
                return door;
            }
        }

        return new int[] { spawnX, spawnY };
    }

    public void addPlayer(Player player) {
        if(playersInRoom.contains(player)) {
            return;
        }

        Player oldPlayer = getPlayerByUsername(player.getUsername());
        if(oldPlayer != null) {
            playersInRoom.remove(oldPlayer);
        }

        playersInRoom.add(player);
    }

    public void removePlayer(Player player) {
        if(!playersInRoom.contains(player)) {
            return;
        }

        playersInRoom.remove(player);
    }

    public Player getPlayerByUsername(String username) {
        Optional<?> playerFound = playersInRoom.stream().filter(player -> player.getUsername().equals(username)).findFirst();
        if(playerFound.isEmpty()) {
            return null;
        }

        return (Player) playerFound.get();
    }

    public Set<Player> getPlayersInRoom() {
        return playersInRoom;
    }
}