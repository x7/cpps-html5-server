package org.awesome.game.world;

import org.awesome.database.operations.OnlineOperations;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.util.PortHelper;

import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

public class ServerStatus {
    private static final int UPDATE_SECONDS = 5;
    private static final ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();

    public static void start() {
        removePlayers();
        timer.scheduleAtFixedRate(OnlineOperations::setRunning, 0, UPDATE_SECONDS, TimeUnit.SECONDS);

        for(GameWorld world : GameWorld.values()) {
            for(Server server : world.getServerManager().getHostedServers()) {
                Logger.log(LogType.INFO, "Hosting the " + world.getSchema() + " server " + server.getDisplayName() + " on port " + PortHelper.getPort());
            }
        }
    }

    public static void stop() {
        timer.shutdownNow();
        OnlineOperations.setStopped();
        removePlayers();
    }

    private static void removePlayers() {
        for(GameWorld world : GameWorld.values()) {
            OnlineOperations.removeAllPlayers(world.getSchema());
        }
    }
}
