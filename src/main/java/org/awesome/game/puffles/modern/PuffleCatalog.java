package org.awesome.game.puffles.modern;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.ArrayList;
import java.util.List;

public class PuffleCatalog {
    private static final JsonNode catalog = JsonUtil.readGameData("puffles.json");

    public static JsonNode getPuffle(int kind) {
        return catalog.path("puffles").get(String.valueOf(kind));
    }

    public static JsonNode getItem(int itemId) {
        return catalog.path("items").get(String.valueOf(itemId));
    }

    public static int getFavouriteFood(int kind) {
        return getPuffle(kind).path("food").asInt();
    }

    public static int getFavouriteToy(int kind) {
        return getPuffle(kind).path("toy").asInt();
    }

    public static List<Integer> getTreasure(String treasureType, int puffleKind) {
        List<Integer> itemIds = new ArrayList<>();
        for(JsonNode itemId : catalog.path("treasure").path(treasureType).path(String.valueOf(puffleKind))) {
            itemIds.add(itemId.asInt());
        }

        return itemIds;
    }
}
