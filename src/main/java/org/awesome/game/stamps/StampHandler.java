package org.awesome.game.stamps;

import org.awesome.annotations.RegisterStamp;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;

import java.util.List;
import java.util.Map;
import java.util.Set;

public abstract class StampHandler {
    public int getStampId() {
        return getClass().getAnnotation(RegisterStamp.class).id();
    }

    public void onJoinServer(StampEvent event) {
    }

    public void onJoinRoom(StampEvent event) {
    }

    public void onDance(StampEvent event) {
    }

    public void onLeave(String username) {
    }

    public void onSnowball(StampEvent event, double x, double y) {
    }

    public void onEmote(StampEvent event, String emote) {
    }

    protected void award(StampEvent event, String username) {
        event.world().getStampManager().awardStamp(event.world(), username, getStampId(), event.messagingTemplate());
    }

    protected void award(StampEvent event) {
        award(event, event.username());
    }

    protected boolean isDancing(Player player) {
        Map<String, Object> animation = player.getAnimation();
        if(animation == null) {
            return false;
        }

        String key = String.valueOf(animation.get("animationKey"));

        return key.equals("dance") || key.startsWith("penguin_dance");
    }

    protected boolean isWearingOnly(Player player, List<Set<Integer>> outfit) {
        List<Integer> worn = PenguinData.ITEM_SLOTS.stream()
                .map(slot -> player.getItems().getOrDefault(slot, 0))
                .filter(itemId -> itemId != 0)
                .toList();
        if(worn.size() != outfit.size()) {
            return false;
        }

        for(Set<Integer> piece : outfit) {
            if(worn.stream().noneMatch(piece::contains)) {
                return false;
            }
        }

        return true;
    }
}
