package org.awesome.preflight;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.Database;
import org.awesome.util.config.ConfigHelper;

public class DatabaseCheck {
    public static boolean checkDatabase() {
        JsonNode host = ConfigHelper.getValue("database.host");
        JsonNode port = ConfigHelper.getValue("database.port");
        JsonNode username = ConfigHelper.getValue("database.username");
        JsonNode password = ConfigHelper.getValue("database.password");
        JsonNode databaseName = ConfigHelper.getValue("database.database_name");

        if(!isValidText(host)) {
            System.out.println("Database host is not valid");
            return false;
        }

        if(port == null || !port.canConvertToInt() || port.asInt() < 1 || port.asInt() > 65535) {
            System.out.println("Database port is not valid it must be a number between 1 and 65535");
            return false;
        }

        if(!isValidText(username)) {
            System.out.println("Database username is not valid");
            return false;
        }

        if(!isValidText(password)) {
            System.out.println("Database password is not valid");
            return false;
        }

        if(!isValidText(databaseName)) {
            System.out.println("Database name is not valid");
            return false;
        }

        boolean connected = Database.connectToDatabase(host.asText(), port.asInt(), username.asText(), password.asText(), databaseName.asText());
        if(!connected) {
            System.out.println("Failed to connect to database exiting program");
            return false;
        }

        try {
            Database.initAll("org.awesome.database.modals");
        } catch (Exception error) {
            System.out.println("Failed to set up the database tables exiting program");
            error.printStackTrace();
            return false;
        }

        return true;
    }

    private static boolean isValidText(JsonNode node) {
        return node != null && node.isTextual() && !node.asText().isBlank();
    }
}
