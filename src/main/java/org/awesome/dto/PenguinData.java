package org.awesome.dto;

import java.util.List;
import java.util.Map;

public class PenguinData {
    public static final List<String> ITEM_SLOTS = List.of("head", "face", "neck", "body", "hand", "feet", "pin", "background");
    public static final String COLOR_SLOT = "color";

    private final int id;
    private final String username;
    private final String displayName;
    private final String password;
    private final String email;
    private final int color;
    private final int coins;
    private final boolean member;
    private final int membershipBadge;
    private final boolean emailVerified;
    private final boolean usernameVerified;
    private final Map<String, Integer> items;

    public PenguinData(int id, String username, String displayName, String password, String email, int color, int coins, boolean member, int membershipBadge, boolean emailVerified, boolean usernameVerified, Map<String, Integer> items) {
        this.id = id;
        this.username = username;
        this.displayName = displayName;
        this.password = password;
        this.email = email;
        this.color = color;
        this.coins = coins;
        this.member = member;
        this.membershipBadge = membershipBadge;
        this.emailVerified = emailVerified;
        this.usernameVerified = usernameVerified;
        this.items = items;
    }

    public int getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public String getDisplayName() {
        return displayName;
    }

    public String getPassword() {
        return password;
    }

    public String getEmail() {
        return email;
    }

    public int getColor() {
        return color;
    }

    public int getCoins() {
        return coins;
    }

    public boolean isMember() {
        return member;
    }

    public int getMembershipBadge() {
        return membershipBadge;
    }

    public boolean isEmailVerified() {
        return emailVerified;
    }

    public boolean isUsernameVerified() {
        return usernameVerified;
    }

    public int getItem(String slot) {
        return items.getOrDefault(slot, 0);
    }

    public Map<String, Integer> getItems() {
        return items;
    }

    public static boolean isWearSlot(String slot) {
        return ITEM_SLOTS.contains(slot) || COLOR_SLOT.equals(slot);
    }
}
