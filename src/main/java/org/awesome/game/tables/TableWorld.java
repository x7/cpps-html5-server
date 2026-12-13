package org.awesome.game.tables;

import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.function.BiFunction;

public record TableWorld(Map<Integer, Table> tables, Map<String, Table> members) {
    public TableWorld() {
        this(new LinkedHashMap<>(), new HashMap<>());
    }

    public void add(String room, BiFunction<Integer, String, Table> game, int... ids) {
        for(int id : ids) {
            tables.put(id, game.apply(id, room));
        }
    }
}
