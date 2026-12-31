package org.awesome.game.mascots;

import org.awesome.dto.Player;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;

import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class MascotMeetings {
    // mascots they were in a room with or saw on an igloo's likes since they logged in
    private static final Map<String, Set<String>> metMascots = new ConcurrentHashMap<>();

    public static void onJoinRoom(GameWorld world, Room room, String username) {
        for(Player player : room.getPlayers()) {
            meet(world, username, player.getUsername());
        }
    }

    public static void meet(GameWorld world, String username, String otherName) {
        addMascot(world, username, otherName);
        addMascot(world, otherName, username);
    }

    private static void addMascot(GameWorld world, String username, String mascot) {
        if(MascotManager.isMascot(world, mascot)) {
            metMascots.computeIfAbsent(world.getUser(username), user -> ConcurrentHashMap.newKeySet()).add(mascot.toLowerCase());
        }
    }

    public static boolean hasMet(GameWorld world, String username, String mascot) {
        return metMascots.getOrDefault(world.getUser(username), Set.of()).contains(mascot.toLowerCase());
    }

    public static void forget(String user) {
        metMascots.remove(user);
    }
}
