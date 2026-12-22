package org.awesome;

import org.awesome.database.Database;
import org.awesome.database.cache.LogCaches;
import org.awesome.game.world.ServerStatus;
import org.awesome.preflight.ConfigCheck;
import org.awesome.preflight.DatabaseCheck;
import org.awesome.preflight.EmailCheck;
import org.awesome.preflight.GameDataCheck;
import org.awesome.preflight.PacketCheck;
import org.awesome.preflight.PortCheck;
import org.awesome.preflight.ProductionCheck;
import org.awesome.util.LogCleaner;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.websocket.ServerRelay;
import org.awesome.websocket.events.IdleTimer;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class Main {
    public static String environment = "development";

    public static void main(String[] args) {
        LogCleaner.deleteOldLogs();

        boolean ready = ConfigCheck.checkConfig()
            && PortCheck.checkPort()
            && GameDataCheck.checkGameData()
            && PacketCheck.checkPackets()
            && DatabaseCheck.checkDatabase();

        if(!ready) {
            Logger.log(LogType.ERROR, "The preflight checks failed, the server was not started");
            System.exit(1);
        }

        ProductionCheck.showWarnings();
        EmailCheck.showWarnings();
        LogCaches.load();
        ServerStatus.start();
        ServerRelay.start();
        IdleTimer.start();
        SpringApplication.getShutdownHandlers().add(Main::stop);
        SpringApplication.run(Main.class, args);
    }

    private static void stop() {
        IdleTimer.stop();
        ServerStatus.stop();
        Database.disconnect();
    }
}
