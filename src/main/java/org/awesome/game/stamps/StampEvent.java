package org.awesome.game.stamps;

import org.awesome.dto.Player;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;

import java.util.Set;

public record StampEvent(GameWorld world, String username, Room room, int age) {
    public boolean inRoom(String roomName) {
        return room != null && room.getRoomName().equals(roomName);
    }

    public boolean inRoom(Set<String> roomNames) {
        return room != null && roomNames.contains(room.getRoomName());
    }

    public Player getPlayer() {
        return room == null ? null : room.getPlayer(username);
    }
}
