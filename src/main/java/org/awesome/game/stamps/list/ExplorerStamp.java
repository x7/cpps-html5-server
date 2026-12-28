package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@RegisterStamp(id = 190)
public class ExplorerStamp extends StampHandler {
    private static final Set<String> ROOMS = Set.of("SnowFortsScene", "DocksScene", "BeachScene", "ForestScene", "PlazaScene", "SkiVillageScene", "TownScene");
    private final Map<String, Set<String>> visited = new ConcurrentHashMap<>();

    @Override
    public void onJoinRoom(StampEvent event) {
        if(!event.inRoom(ROOMS)) {
            return;
        }

        Set<String> rooms = visited.computeIfAbsent(event.username(), key -> ConcurrentHashMap.newKeySet());
        rooms.add(event.room().getRoomName());
        if(rooms.size() == ROOMS.size()) {
            award(event);
        }
    }

    @Override
    public void onLeave(String username) {
        visited.remove(username);
    }
}
