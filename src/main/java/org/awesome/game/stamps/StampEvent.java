package org.awesome.game.stamps;

import org.awesome.dto.Player;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;

import java.util.Set;

public record StampEvent(GameWorld world, String username, Room room, int age) {
    public boolean inRoom(String roomName) {
        return room != null && room.getRoomName().equals(roomName);
    }

    public boolean inRoom(Set<String> roomNames) {
        return room != null && roomNames.contains(room.getRoomName());
    }

    public boolean inOwnIgloo() {
        return room != null && room.getRoomName().equals(RoomManager.IGLOO_PREFIX + username);
    }

    public Player getPlayer() {
        return room == null ? null : room.getPlayer(username);
    }
}
