package org.awesome.game.world;

import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class Server {
    private final Set<String> players = ConcurrentHashMap.newKeySet();
    private final String id;
    private final String displayName;
    private final boolean safeChatOnly;
    private final int maxPlayers;

    public Server(String id, String displayName, boolean safeChatOnly, int maxPlayers) {
        this.id = id;
        this.displayName = displayName;
        this.safeChatOnly = safeChatOnly;
        this.maxPlayers = maxPlayers;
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

    public boolean isFull() {
        return players.size() >= maxPlayers;
    }

    public void addPlayer(String username) {
        players.add(username);
    }

    public void removePlayer(String username) {
        players.remove(username);
    }

    public boolean hasPlayer(String username) {
        for(String player : players) {
            if(player.equalsIgnoreCase(username)) {
                return true;
            }
        }

        return false;
    }

    public Set<String> getPlayers() {
        return players;
    }
}
