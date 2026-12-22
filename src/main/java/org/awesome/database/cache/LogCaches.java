package org.awesome.database.cache;

import org.awesome.database.Database;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.util.Map;

public class LogCaches {
    static final Map<String, ChatCache> CHAT = Map.of(Database.MODERN, new ChatCache(Database.MODERN), Database.OLD, new ChatCache(Database.OLD));
    static final Map<String, StaffLogCache> STAFF_LOG = Map.of(Database.MODERN, new StaffLogCache(Database.MODERN), Database.OLD, new StaffLogCache(Database.OLD));

    public static void load() {
        for(String schema : CHAT.keySet()) {
            int messages = CHAT.get(schema).refresh();
            int actions = STAFF_LOG.get(schema).refresh();
            Logger.log(LogType.DATABASE, "Loaded " + messages + " chat messages and " + actions + " staff actions of '" + schema + "' into the cache");
        }
    }

    public static void clear(String schema) {
        CHAT.get(schema).clear();
        STAFF_LOG.get(schema).clear();
    }
}
