package org.awesome.websocket.events;

import org.awesome.game.world.GameWorld;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.websocket.DisconnectWebsocket;
import org.awesome.websocket.Messenger;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

public class IdleTimer {
    private static final long MAX_IDLE_TIME = TimeUnit.MINUTES.toNanos(10);
    private static final int CHECK_SECONDS = 10;

    private static final Map<String, Long> lastActive = new ConcurrentHashMap<>();
    private static final ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();

    public static void start() {
        timer.scheduleWithFixedDelay(IdleTimer::kickIdlePlayers, CHECK_SECONDS, CHECK_SECONDS, TimeUnit.SECONDS);
    }

    public static void stop() {
        timer.shutdownNow();
    }

    public static void addPlayer(String user) {
        lastActive.put(user, System.nanoTime());
    }

    public static void removePlayer(String user) {
        lastActive.remove(user);
    }

    public static void setActive(String user) {
        lastActive.replace(user, System.nanoTime());
    }

    private static void kickIdlePlayers() {
        for(String user : lastActive.keySet()) {
            if(isIdle(user)) {
                kickPlayer(user);
            }
        }
    }

    private static boolean isIdle(String user) {
        Long activeTime = lastActive.get(user);

        return activeTime != null && System.nanoTime() - activeTime >= MAX_IDLE_TIME;
    }

    private static void kickPlayer(String user) {
        removePlayer(user);
        String sessionId = Connect.getSessionId(user);
        if(sessionId == null) {
            return;
        }

        Logger.log(LogType.WEBSOCKET, user + " was kicked for being idle");
        Messenger.sendToPlayer(GameWorld.fromUser(user), GameWorld.getUsername(user), "time_out", Map.of());
        DisconnectWebsocket.kickSessionLater(sessionId);
    }
}
