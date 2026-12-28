package org.awesome.dto;

import java.util.Map;

public class Player {
    private final String username;
    private final String displayName;
    private double x;
    private double y;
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
