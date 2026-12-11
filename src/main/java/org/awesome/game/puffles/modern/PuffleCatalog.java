package org.awesome.game.puffles.modern;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

public class PuffleCatalog {
    private static final Path DATA = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data", "puffles.json");
    private static JsonNode data = null;

    private static synchronized JsonNode getData() {
        if(data == null) {
            data = JsonUtil.readJsonFile(DATA);
        }

        return data;
    }

    public static JsonNode getPuffle(int kind) {
        return getData().path("puffles").get(String.valueOf(kind));
    }

    public static JsonNode getItem(int itemId) {
        return getData().path("items").get(String.valueOf(itemId));
    }

    public static int getFavouriteFood(int kind) {
        return getPuffle(kind).path("food").asInt();
    }

    public static int getFavouriteToy(int kind) {
        return getPuffle(kind).path("toy").asInt();
    }

    public static List<Integer> getTreasure(String kind, int puffleKind) {
        List<Integer> ret = new ArrayList<>();
        for(JsonNode id : getData().path("treasure").path(kind).path(String.valueOf(puffleKind))) {
            ret.add(id.asInt());
        }

        return ret;
    }
}
