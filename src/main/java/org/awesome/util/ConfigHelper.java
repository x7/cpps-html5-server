package org.awesome.util;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.awesome.Main;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class ConfigHelper {
    private static final Path CONFIG_FILE = Path.of("config.json").toAbsolutePath();
    public static final String DEFAULT_VALUE = "CHANGE_THIS_IF_PRODUCTION";
    private static final String DEFAULT_CONFIG = """
        {
            "logging": {
                "success": true,
                "info": true,
                "warn": true,
                "error": true,
                "database": true,
                "queries": true,
                "api": true,
                "websocket": true,
                "packets_in": true,
                "packets_out": true
            },
            "database": {
                "host": "",
                "port": 5432,
                "username": "",
                "password": "%s",
                "database_name": ""
            },
            "email": {
                "host": "%s",
                "port": 587,
                "username": "",
                "password": "",
                "from_address": "%s",
                "from_name": "Club Penguin",
                "site_url": "http://localhost:5173"
            },
            "jwt_secret": "%s"
        }
    """.replace("%s", DEFAULT_VALUE);

    private static JsonNode config;

    public static boolean load() throws IOException {
        if(!Files.exists(CONFIG_FILE)) {
            createConfig();
        }

        JsonNode allConfigs = JsonUtil.readJsonFile(CONFIG_FILE);
        if(allConfigs == null || !allConfigs.path(Main.environment).isObject()) {
            Logger.log(LogType.ERROR, "Couldn't find " + Main.environment + " in the config");
            return false;
        }

        config = allConfigs.get(Main.environment);

        return true;
    }

    private static void createConfig() throws IOException {
        JsonNode defaultConfig = getDefaultConfig();
        ObjectNode allConfigs = JsonUtil.objectMapper.createObjectNode();
        allConfigs.set("development", defaultConfig);
        allConfigs.set("production", defaultConfig);

        Files.writeString(CONFIG_FILE, allConfigs.toPrettyString());
        Logger.log(LogType.INFO, "Created a new config at " + CONFIG_FILE + " fill it in before starting again");
    }

    public static JsonNode getDefaultConfig() throws IOException {
        return JsonUtil.objectMapper.readTree(DEFAULT_CONFIG);
    }

    public static JsonNode getConfig() {
        return config;
    }

    public static JsonNode getValue(String key) {
        return config.at("/" + key.replace('.', '/'));
    }
}
