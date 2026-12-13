package org.awesome.game.waddles;

import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.Map;

public record WaddleWorld(Map<Integer, Waddle> waddles, Map<String, Waddle> seated, Map<String, SledGame> games) {
    public WaddleWorld() {
        this(new LinkedHashMap<>(), new HashMap<>(), new HashMap<>());
    }

    public void add(Waddle waddle) {
        waddles.put(waddle.id(), waddle);
    }
}
