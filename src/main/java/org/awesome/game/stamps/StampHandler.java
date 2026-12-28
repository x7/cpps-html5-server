package org.awesome.game.stamps;

import org.awesome.annotations.RegisterStamp;
import org.awesome.dto.Player;

import java.util.List;
import java.util.Set;
import java.util.function.Predicate;

public abstract class StampHandler {
    private static final List<String> CLOTHING_SLOTS = List.of("head", "face", "neck", "body", "hand", "feet");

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

    public void onRoomUpdate(StampEvent event) {
    }

    public void onIglooUpdate(StampEvent event) {
    }

    public void onClaim(StampEvent event) {
    }

    protected int getStampId() {
        return getClass().getAnnotation(RegisterStamp.class).id();
    }

    protected void award(StampEvent event, String username) {
        event.world().getStampManager().giveStamp(event.world(), username, getStampId());
    }

    protected void award(StampEvent event) {
        award(event, event.username());
    }

    protected void awardCrowd(StampEvent event, int needed, Predicate<Player> isInCrowd) {
        List<Player> crowd = event.room().getPlayers().stream().filter(isInCrowd).toList();
        if(crowd.size() < needed) {
            return;
        }

        for(Player player : crowd) {
            award(event, player.getUsername());
        }
    }

    protected boolean isWearing(Player player, Set<Integer> items) {
        return player.getItems().values().stream().anyMatch(items::contains);
    }

    protected boolean isWearingAll(Player player, List<Set<Integer>> outfit) {
        return outfit.stream().allMatch(piece -> isWearing(player, piece));
    }

    protected boolean isWearingOnly(Player player, List<Set<Integer>> outfit) {
        List<Integer> wornItems = CLOTHING_SLOTS.stream()
            .map(slot -> player.getItems().getOrDefault(slot, 0))
            .filter(itemId -> itemId != 0)
            .toList();

        return wornItems.size() == outfit.size() && isWearingAll(player, outfit);
    }
}
