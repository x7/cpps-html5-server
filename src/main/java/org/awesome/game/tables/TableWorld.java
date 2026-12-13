package org.awesome.game.tables;

import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.Map;

public record TableWorld(Map<Integer, FourTable> tables, Map<String, FourTable> members) {
    public TableWorld() {
        this(new LinkedHashMap<>(), new HashMap<>());
    }

    public void add(String room, int... ids) {
        for(int id : ids) {
            tables.put(id, new FourTable(id, room));
        }
    }
}
