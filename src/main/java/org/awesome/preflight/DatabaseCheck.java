package org.awesome.preflight;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.Database;
import org.awesome.util.ConfigHelper;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.util.List;

public class DatabaseCheck {
    public static boolean checkDatabase() {
        for(String key : List.of("host", "username", "password", "database_name")) {
            if(getSetting(key).asText().isBlank()) {
                Logger.log(LogType.ERROR, "Database " + key + " is not valid");
                return false;
            }
        }

        int port = getSetting("port").asInt();
        if(port < 1 || port > 65535) {
            Logger.log(LogType.ERROR, "Database port is not valid it must be a number between 1 and 65535");
            return false;
        }

        boolean connected = Database.connectToDatabase(getSetting("host").asText(), port, getSetting("username").asText(), getSetting("password").asText(), getSetting("database_name").asText());
        if(!connected) {
            Logger.log(LogType.ERROR, "Failed to connect to database exiting program");
            return false;
        }

        try {
            Database.initAll("org.awesome.database.modals");
            return true;
        } catch(Exception error) {
            Logger.error("Failed to set up the database tables exiting program", error);
            return false;
        }
    }

    private static JsonNode getSetting(String key) {
        return ConfigHelper.getValue("database." + key);
    }
}
