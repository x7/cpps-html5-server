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

    public Map<String, Object> toMap() {
        Map<String, Object> ret = new HashMap<>();
        ret.put("id", id);
        ret.put("name", name);
        ret.put("type", type);
        ret.put("subtype", subtype);
        ret.put("food", food);
        ret.put("play", play);
        ret.put("rest", rest);
        ret.put("clean", clean);
        ret.put("hat", hat);
        ret.put("backyard", backyard);
        ret.put("walking", walking);
        ret.put("adopted", adopted);

        return ret;
    }
}
