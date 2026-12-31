package org.awesome.game.dance;

import org.awesome.game.world.GameWorld;
import org.awesome.websocket.Messenger;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.ThreadLocalRandom;

public class DanceFloor {
    private static final int MAX_DANCERS = 15;
    private static final int EMPTY_FLOOR_WAIT = 30000;
    private static final int RESULT_WAIT = 1500;
    private static final int SPARE_MILLIS = 500;

    private final GameWorld world;
    private final Map<String, String> queue = new LinkedHashMap<>();
    private final Map<String, Dancer> dancers = new LinkedHashMap<>();
    private ScheduledFuture<?> nextRound;
    private long nextSongTime;
    private int nextSong = ThreadLocalRandom.current().nextInt(DanceSongs.count());
    private int song;
    private int seed;
    private long startedAt;

    public DanceFloor(GameWorld world) {
        this.world = world;
    }

    public synchronized void join(String username, String displayName) {
        if(!queue.containsKey(username) && queue.size() >= MAX_DANCERS) {
            send(username, Map.of("action", "full"));
            return;
        }

        removeDancer(username);
        queue.put(username, displayName);
        if(nextRound == null) {
            scheduleRound(EMPTY_FLOOR_WAIT);
        }

        send(username, Map.of("action", "queued", "song", nextSong, "wait", Math.max(0, nextSongTime - System.currentTimeMillis())));
    }

    public synchronized void leave(String username) {
        queue.remove(username);
        removeDancer(username);
        if(nextRound != null && queue.isEmpty() && dancers.isEmpty()) {
            nextRound.cancel(false);
            nextRound = null;
        }
    }

    public synchronized String findProblem(String username, DanceKeys keys) {
        Dancer dancer = dancers.get(username);
        if(dancer == null || keys.seed() != seed) {
            return null;
        }

        double songTime = (System.nanoTime() - startedAt) / 1e6;
        double lastTime = dancer.getLastTime();
        for(DanceKeys.Key key : keys.keys()) {
            if(key.time() < lastTime) {
                return "keys went back in time";
            }

            if(key.time() > songTime + SPARE_MILLIS) {
                return "pressed a key %.1f seconds before that part of the song".formatted((key.time() - songTime) / 1000);
            }

            lastTime = key.time();
        }

        return null;
    }

    public synchronized void playKeys(String username, DanceKeys keys) {
        Dancer dancer = dancers.get(username);
        if(dancer == null || keys.seed() != seed) {
            return;
        }

        dancer.play(keys, song);
        sendScores("scores");
    }

    private void removeDancer(String username) {
        if(dancers.remove(username) != null) {
            sendScores("scores");
        }
    }

    private void scheduleRound(int wait) {
        nextSongTime = System.currentTimeMillis() + wait;
        nextRound = DanceManager.schedule(this::changeRound, wait);
    }

    private synchronized void changeRound() {
        nextRound = null;
        sendScores("finish");
        dancers.clear();
        if(!queue.isEmpty()) {
            startRound();
        }
    }

    private void startRound() {
        queue.forEach((username, displayName) -> dancers.put(username, new Dancer(displayName)));
        queue.clear();

        song = nextSong;
        nextSong = (nextSong + 1) % DanceSongs.count();
        scheduleRound(DanceSongs.getLength(song) + RESULT_WAIT);

        seed = ThreadLocalRandom.current().nextInt(1, Integer.MAX_VALUE);
        startedAt = System.nanoTime();
        dancers.keySet().forEach(username -> send(username, Map.of("action", "start", "song", song, "seed", seed)));
        sendScores("scores");
    }

    private void sendScores(String action) {
        List<Map<String, Object>> scores = new ArrayList<>();
        dancers.forEach((username, dancer) -> scores.add(Map.of("username", username, "name", dancer.getDisplayName(), "score", dancer.getScore())));
        dancers.keySet().forEach(username -> send(username, Map.of("action", action, "scores", scores)));
    }

    private void send(String username, Map<String, Object> message) {
        Messenger.sendToPlayer(world, username, "dance_contest", message);
    }
}
