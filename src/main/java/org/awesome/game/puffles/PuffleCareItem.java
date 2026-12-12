package org.awesome.game.puffles;

import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public record PuffleCareItem(int id, String name, int cost, int quantity, int rootId, boolean member, String action, int puffleType) {
    public static final int MAX_FOOD = 99;
    public static final String SUPER_PLAY = "superplay";

    private static final int TOY_COST = 200;
    private static final int ANY_PUFFLE = -1;

    public static final Map<Integer, PuffleCareItem> ITEMS = Stream.of(
        food(9, "Bunch of 5 Carrots", 20, 5, 6, "feed"),
        food(10, "Bunch of 10 Carrots", 40, 10, 6, "feed"),
        food(11, "Box of Pizza", 40, 8, 7, "feed"),
        food(12, "2 Boxes of Pizza", 80, 16, 7, "feed"),
        food(13, "3 Boxes of Pizza", 120, 24, 7, "feed"),
        food(24, "Pack of Bubble Gum", 50, 10, 5, "gum"),
        food(25, "Box of Cookies", 100, 10, 4, "cookie"),
        food(26, "Box of Puffle O's", 200, 10, 3, "feed"),
        toy(14, "Red Puffle's Cannon", 5),
        toy(15, "Blue Puffle's Bouncy Ball", 0),
        toy(16, "Green Puffle's Propeller Cap", 3),
        toy(17, "Purple Puffle's Disco Ball", 4),
        toy(18, "Yellow Puffle's Director's Chair & Camera", 6),
        toy(19, "Black Puffle's Hot Sauce", 2),
        toy(20, "White Puffle's Skate", 7),
        toy(21, "Pink Puffle's Trampoline", 1),
        toy(22, "Brown Puffle's Rocket", 9),
        toy(23, "Orange Puffle's Wagon", 8)
    ).collect(Collectors.toMap(PuffleCareItem::id, Function.identity()));

    private static PuffleCareItem food(int id, String name, int cost, int quantity, int rootId, String action) {
        return new PuffleCareItem(id, name, cost, quantity, rootId, false, action, ANY_PUFFLE);
    }

    private static PuffleCareItem toy(int id, String name, int puffleType) {
        return new PuffleCareItem(id, name, TOY_COST, 1, id, true, SUPER_PLAY, puffleType);
    }

    public static PuffleCareItem byRoot(int rootId) {
        return ITEMS.values().stream().filter(item -> item.rootId() == rootId).findFirst().orElse(null);
    }

    public int maxQuantity() {
        return SUPER_PLAY.equals(action) ? 1 : MAX_FOOD;
    }

    public boolean worksOn(String careAction, int type) {
        return action.equals(careAction) && (puffleType == ANY_PUFFLE || puffleType == type);
    }

    public Map<String, Object> toResponse() {
        Map<String, Object> ret = new HashMap<>();
        ret.put("id", id);
        ret.put("name", name);
        ret.put("cost", cost);

        return ret;
    }
}
