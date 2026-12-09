package org.awesome.game.stamps.base;

import org.awesome.dto.Player;
import org.awesome.game.stamps.StampEvent;

import java.util.List;
import java.util.Set;

public abstract class ServeStamp extends RoomCountStamp {
    private final String room;
    private final List<Set<Integer>> outfit;
    private final Set<String> emotes;

    protected ServeStamp(String room, List<Set<Integer>> outfit, Set<String> emotes) {
        super(5);
        this.room = room;
        this.outfit = outfit;
        this.emotes = emotes;
    }

    @Override
    public void onEmote(StampEvent event, String emote) {
        Player player = event.getPlayer();
        if(player == null || !event.inRoom(room) || !emotes.contains(emote)) {
            return;
        }

        if(isWearingOnly(player, outfit)) {
            addCount(event);
        }
    }
}
