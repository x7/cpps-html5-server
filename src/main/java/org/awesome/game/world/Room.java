package org.awesome.game.world;

import org.awesome.dto.Player;
import org.awesome.game.hockey.PuckGame;

import java.util.List;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class Room {
    private final Set<Player> players = ConcurrentHashMap.newKeySet();
    private final String roomName;
    private final String displayName;
    private final boolean available;
    private final boolean solo;
    private final boolean memberOnly;
    private final boolean construction;
    private final int maxPlayers;
    private final int[] spawn;
    private final List<int[]> doorSpawns;
    private final Set<String> wallMaps = ConcurrentHashMap.newKeySet();
    private PuckGame puckGame;

    public Room(String roomName, String displayName, boolean available, boolean solo, boolean memberOnly, boolean construction, int maxPlayers, int[] spawn, List<int[]> doorSpawns) {
        this.roomName = roomName;
        this.displayName = displayName;
        this.available = available;
        this.solo = solo;
        this.memberOnly = memberOnly;
        this.construction = construction;
        this.maxPlayers = maxPlayers;
        this.spawn = spawn;
        this.doorSpawns = doorSpawns;
        if(!RoomManager.isIgloo(roomName)) {
            wallMaps.add(RoomManager.getConfigName(roomName));
        }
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

    public boolean isMemberOnly() {
        return memberOnly;
    }

    public boolean isUnderConstruction() {
        return construction;
    }

    public int getMaxPlayers() {
        return maxPlayers;
    }

    public int[] getSpawn(Integer x, Integer y) {
        if(x == null || y == null) {
            return spawn;
        }

        for(int[] doorSpawn : doorSpawns) {
            if(doorSpawn[0] == x && doorSpawn[1] == y) {
                return doorSpawn;
            }
        }

        return spawn;
    }

    public Set<String> getWallMaps() {
        return wallMaps;
    }

    // the last building stays, some players are still loading the new one
    public void addIglooWalls(int building) {
        wallMaps.add("igloo_" + building);
    }

    // null in rooms without a puck
    public synchronized PuckGame getPuckGame(GameWorld world) {
        if(puckGame == null) {
            puckGame = PuckGame.create(world, roomName);
        }

        return puckGame;
    }

    public void addPlayer(Player player) {
        players.removeIf(oldPlayer -> oldPlayer.getUsername().equals(player.getUsername()));
        players.add(player);
    }

    public void removePlayer(Player player) {
        players.remove(player);
    }

    public Player getPlayer(String username) {
        for(Player player : players) {
            if(player.getUsername().equals(username)) {
                return player;
            }
        }

        return null;
    }

    public Set<Player> getPlayers() {
        return players;
    }

    public List<Player> getVisiblePlayers(Player viewer) {
        if(solo) {
            return List.of();
        }

        return players.stream().filter(player -> player != viewer).toList();
    }
}
