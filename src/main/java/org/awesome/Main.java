package org.awesome;

import org.awesome.preflight.ConfigCheck;
import org.awesome.preflight.DatabaseCheck;
import org.awesome.websocket.packets.PacketRegistry;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class Main {
    public static String environment = "development";

    public static void main(String[] args) {
        String env = System.getenv("CPPS_ENVIRONMENT");
        if(env != null && !env.isBlank()) {
            environment = env;
        }

        // first check config
        if(!ConfigCheck.checkConfig()) {
            System.exit(1);
        }

        // second check database
        if(!DatabaseCheck.checkDatabase()) {
            System.exit(1);
        }

        // third load all game data

        // register packets before anyone can connect
        PacketRegistry.registerPackets();

        // start application
        startSpringApplication(args);
    }

    public static void startSpringApplication(String[] args) {
        SpringApplication.run(Main.class, args);
    }
}