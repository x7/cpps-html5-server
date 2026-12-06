package org.awesome.dto;

import java.util.Map;

public class Player {
    private String username;
    private double x;
    private double y;
    private int color;
    private boolean member;
    private Map<String, Integer> items;

    public Player(String username, double x, double y, int color, boolean member, Map<String, Integer> items) {
        this.username = username;
        this.x = x;
        this.y = y;
        this.color = color;
        this.member = member;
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

    public void setUsername(String username) {
        this.username = username;
    }

    public boolean isMember() {
        return member;
    }

    public int getColor() {
        return color;
    }

    public Map<String, Integer> getItems() {
        return items;
    }

    public void setItem(String slot, int itemId) {
        items.put(slot, itemId);
    }
}
