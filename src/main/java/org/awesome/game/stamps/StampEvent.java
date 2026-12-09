package org.awesome.game.stamps;

import org.awesome.dto.Player;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Set;

public record StampEvent(GameWorld world, String username, Room room, int age, SimpMessagingTemplate messagingTemplate) {
    public boolean inRoom(String roomName) {
        return room != null && room.getRoomName().equals(roomName);
    }

    public boolean inRoom(Set<String> roomNames) {
        return room != null && roomNames.contains(room.getRoomName());
    }

    public Player getPlayer() {
        if(room == null) {
            return null;
        }

        return room.getPlayerByUsername(username);
    }
}
