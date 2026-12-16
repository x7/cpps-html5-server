package org.awesome.dto;

import java.util.HashMap;
import java.util.Map;

public record ModernPuffleData(int id, int ownerId, String name, int type, int subtype, int food, int play, int rest, int clean,
                               int hat, boolean backyard, boolean walking, boolean hasDug, long adopted) {
    public ModernPuffleData withStats(int food, int play, int rest, int clean) {
        return new ModernPuffleData(id, ownerId, name, type, subtype, food, play, rest, clean, hat, backyard, walking, hasDug, adopted);
    }

    public int getKind() {
        return subtype > 0 ? subtype : type;
    }

    public int getHealth() {
        return food + play + rest + clean;
    }

    public boolean isFull() {
        return food == 100 && play == 100 && rest == 100 && clean == 100;
    }

    public boolean isInIgloo() {
        return !backyard && !walking;
    }

    public Map<String, Object> toMap() {
        Map<String, Object> puffle = new HashMap<>();
        puffle.put("id", id);
        puffle.put("name", name);
        puffle.put("type", type);
        puffle.put("subtype", subtype);
        puffle.put("food", food);
        puffle.put("play", play);
        puffle.put("rest", rest);
        puffle.put("clean", clean);
        puffle.put("hat", hat);
        puffle.put("backyard", backyard);
        puffle.put("walking", walking);
        puffle.put("adopted", adopted);

        return puffle;
    }
}
