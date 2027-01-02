package org.awesome.dto;

import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class Player {
    public record WalkStart(double x, double y, double clock) {
    }

    private final String username;
    private final String displayName;
    private double x;
    private double y;
    // where they are right now, x and y are where they are walking to
    private double standingX;
    private double standingY;
    // null when a kick has to wait for the next walk
    private WalkStart walkStart;
    private final Set<Integer> pressedSwitches = ConcurrentHashMap.newKeySet();
    private int color;
    private final boolean member;
    private final int membershipBadge;
    private final Map<String, Integer> items;
    private String pose = "down";
    private Map<String, Object> animation;
    private Map<String, Object> puffle;
    private String emote = "";
    private boolean thrownSnowball;
    private long lastDig;

    public Player(String username, String displayName, double x, double y, int color, boolean member, int membershipBadge, Map<String, Integer> items) {
        this.username = username;
        this.displayName = displayName;
        this.x = x;
        this.y = y;
        this.standingX = x;
        this.standingY = y;
        this.color = color;
        this.member = member;
        this.membershipBadge = membershipBadge;
        this.items = items;
    }

    public double getX() {
        return x;
    }

    public void setX(double x) {
        this.x = x;
    }

    public double getY() {
        return y;
    }

    public void setY(double y) {
        this.y = y;
    }

    public void standAt(double x, double y) {
        standingX = x;
        standingY = y;
    }

    public void startWalk(double fromX, double fromY, double clock) {
        standAt(fromX, fromY);
        walkStart = new WalkStart(fromX, fromY, clock);
    }

    // players are sent to the client, so this can't be a getter
    public WalkStart findWalkStart() {
        return walkStart;
    }

    // one kick for every walk
    public void useUpWalk() {
        walkStart = null;
    }

    public boolean isStandingIn(double left, double top, double right, double bottom) {
        return standingX >= left && standingX <= right && standingY >= top && standingY <= bottom;
    }

    public String getUsername() {
        return username;
    }

    public String getDisplayName() {
        return displayName;
    }

    public boolean isMember() {
        return member;
    }

    public int getMembershipBadge() {
        return membershipBadge;
    }

    public int getColor() {
        return color;
    }

    public Map<String, Integer> getItems() {
        return items;
    }

    public void setItem(String slot, int itemId) {
        if(PenguinData.COLOR_SLOT.equals(slot)) {
            color = itemId;
            return;
        }

        items.put(slot, itemId);
    }

    public String getPose() {
        return pose;
    }

    public void setPose(String pose) {
        this.pose = pose;
    }

    public Map<String, Object> getAnimation() {
        return animation;
    }

    public void setAnimation(Map<String, Object> animation) {
        this.animation = animation;
    }

    public boolean isDancing() {
        if(animation == null) {
            return false;
        }

        String animationKey = String.valueOf(animation.get("animationKey"));

        return animationKey.equals("dance") || animationKey.startsWith("penguin_dance");
    }

    public Set<Integer> getPressedSwitches() {
        return pressedSwitches;
    }

    public String getEmote() {
        return emote;
    }

    public void setEmote(String emote) {
        this.emote = emote;
    }

    public boolean hasThrownSnowball() {
        return thrownSnowball;
    }

    public void setThrownSnowball(boolean thrownSnowball) {
        this.thrownSnowball = thrownSnowball;
    }

    public long getLastDig() {
        return lastDig;
    }

    public void setLastDig(long lastDig) {
        this.lastDig = lastDig;
    }

    public Map<String, Object> getPuffle() {
        return puffle;
    }

    public void setPuffle(Map<String, Object> puffle) {
        this.puffle = puffle;
    }
}
