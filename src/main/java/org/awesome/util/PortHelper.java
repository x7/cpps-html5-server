package org.awesome.util;

import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

public class PortHelper {
    private static final int DEFAULT_PORT = readDefaultPort();

    public static int getPort() {
        String port = System.getenv("SERVER_PORT");

        return port == null ? DEFAULT_PORT : Integer.parseInt(port.trim());
    }

    public static int getDefaultPort() {
        return DEFAULT_PORT;
    }

    private static int readDefaultPort() {
        Properties settings = new Properties();
        try(InputStream file = PortHelper.class.getResourceAsStream("/application.properties")) {
            settings.load(file);
        } catch(IOException error) {
            Logger.error("Failed to read application.properties", error);
        }

        return Integer.parseInt(settings.getProperty("server.port", "8080").trim());
    }
}
