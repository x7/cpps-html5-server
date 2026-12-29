package org.awesome.game.items;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.Database;
import org.awesome.util.JsonUtil;

import java.util.HashMap;
import java.util.Map;
import java.util.Set;

public class ItemWhitelist {
    public static final String ITEMS = "items";
    public static final String FURNITURE = "furniture";
    public static final String PUFFLES = "puffles";
    public static final String PUFFLE_ITEMS = "puffle_items";
    public static final String MUSIC = "music";
    public static final String CARDS = "cards";

    private static final Map<String, Set<String>> FILES = Map.of(
        "item_whitelist.json", Set.of(ITEMS),
        "igloo_whitelist.json", Set.of("igloo", FURNITURE, "floor", "location", MUSIC),
        "puffle_whitelist.json", Set.of(PUFFLES, PUFFLE_ITEMS),
        "card_whitelist.json", Set.of(CARDS)
    );

    private static final Map<String, Map<String, JsonNode>> whitelists = Map.of(
        Database.MODERN, loadWhitelists(""),
        Database.OLD, loadWhitelists("old/")
    );

    private static Map<String, JsonNode> loadWhitelists(String dataFolder) {
        Map<String, JsonNode> loaded = new HashMap<>();
        FILES.forEach((fileName, types) -> {
            JsonNode whitelist = JsonUtil.readGameData(dataFolder + fileName);
            types.forEach(type -> loaded.put(type, whitelist));
        });

        return loaded;
    }

    public static boolean canBuy(String schema, String type, int itemId) {
        return isListed(schema, "catalogs", type, itemId);
    }

    public static boolean canEarn(String schema, String type, int itemId) {
        return canBuy(schema, type, itemId) || isListed(schema, "rewards", type, itemId);
    }

    private static boolean isListed(String schema, String group, String type, int itemId) {
        return whitelists.get(schema).get(type).path(group).path(type).has(String.valueOf(itemId));
    }
}
