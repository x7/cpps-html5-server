package org.awesome.game.dance;

import org.awesome.game.world.Server;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.TimeUnit;

public class DanceManager {
    public static final int GAME_ID = 952;

    private static final Map<Server, DanceFloor> floors = new ConcurrentHashMap<>();
    private static final ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();

    public static DanceFloor getFloor(Server server) {
        return floors.computeIfAbsent(server, key -> new DanceFloor(key.getWorld()));
    }

    static ScheduledFuture<?> schedule(Runnable task, int delay) {
        return timer.schedule(task, delay, TimeUnit.MILLISECONDS);
    }
}
