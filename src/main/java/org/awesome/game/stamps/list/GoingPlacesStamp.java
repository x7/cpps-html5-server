package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@RegisterStamp(id = 15)
public class GoingPlacesStamp extends StampHandler {
    private final Map<String, Set<String>> visited = new ConcurrentHashMap<>();

    @Override
    public void onJoinRoom(StampEvent event) {
        Set<String> rooms = visited.computeIfAbsent(event.username(), key -> ConcurrentHashMap.newKeySet());
        if(rooms.add(event.room().getRoomName()) && rooms.size() >= 30) {
            award(event);
        }
    }

    @Override
    public void onLeave(String username) {
        visited.remove(username);
    }
}
