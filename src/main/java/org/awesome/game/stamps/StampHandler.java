package org.awesome.game.stamps;

import org.awesome.annotations.RegisterStamp;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;

import java.util.List;
import java.util.Set;

public abstract class StampHandler {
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

    protected int getStampId() {
        return getClass().getAnnotation(RegisterStamp.class).id();
    }

    protected void award(StampEvent event, String username) {
        event.world().getStampManager().awardStamp(event.world(), username, getStampId());
    }

    protected void award(StampEvent event) {
        award(event, event.username());
    }

    protected boolean isDancing(Player player) {
        if(player.getAnimation() == null) {
            return false;
        }

        String animationKey = String.valueOf(player.getAnimation().get("animationKey"));

        return animationKey.equals("dance") || animationKey.startsWith("penguin_dance");
    }

    protected boolean isWearingOnly(Player player, List<Set<Integer>> outfit) {
        List<Integer> wornItems = PenguinData.ITEM_SLOTS.stream()
            .map(slot -> player.getItems().getOrDefault(slot, 0))
            .filter(itemId -> itemId != 0)
            .toList();

        return wornItems.size() == outfit.size() && outfit.stream().allMatch(piece -> wornItems.stream().anyMatch(piece::contains));
    }
}
