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
    private final Map<String, Integer> items;

    public PenguinData(int id, String username, String displayName, String password, String email, int color, int coins, boolean member, int membershipBadge, Map<String, Integer> items) {
        this.id = id;
        this.username = username;
        this.displayName = displayName;
        this.password = password;
        this.email = email;
        this.color = color;
        this.coins = coins;
        this.member = member;
        this.membershipBadge = membershipBadge;
        this.items = items;
    }

    public int getId() {
        return this.id;
    }

    public String getUsername() {
        return this.username;
    }

    public String getDisplayName() {
        return this.displayName;
    }

    public String getPassword() {
        return this.password;
    }

    public String getEmail() {
        return this.email;
    }

    public int getColor() {
        return this.color;
    }

    public int getCoins() {
        return this.coins;
    }

    public boolean isMember() {
        return this.member;
    }

    public int getMembershipBadge() {
        return this.membershipBadge;
    }

    public int getItem(String slot) {
        return this.items.getOrDefault(slot, 0);
    }

    public Map<String, Integer> getItems() {
        return this.items;
    }

    public static boolean isWearSlot(String slot) {
        return ITEM_SLOTS.contains(slot) || COLOR_SLOT.equals(slot);
    }
}
