package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.StampEvent;
import org.awesome.game.stamps.StampHandler;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@RegisterStamp(id = 10)
public class UndergroundStamp extends StampHandler {
    private final Map<String, String> lastRoom = new ConcurrentHashMap<>();

    @Override
    public void onJoinRoom(StampEvent event) {
        String prev = lastRoom.put(event.username(), event.room().getRoomName());
        if(event.inRoom("CaveScene") && "PlazaScene".equals(prev)) {
            award(event);
        }
    }

    @Override
    public void onLeave(String username) {
        lastRoom.remove(username);
    }
}
