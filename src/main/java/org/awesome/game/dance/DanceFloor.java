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
    private static final int MAX_SCORE = 999999;
    private static final int EMPTY_FLOOR_WAIT = 30000;
    private static final int RESULT_WAIT = 1500;
    private static final int[] SONG_LENGTHS = { 123000, 117000, 124000, 130000, 139000, 118000 };

    private final GameWorld world;
    private final Map<String, String> queue = new LinkedHashMap<>();
    private final Map<String, Dancer> dancers = new LinkedHashMap<>();
    private ScheduledFuture<?> nextRound;
    private long nextSongTime;
    private int nextSong = ThreadLocalRandom.current().nextInt(SONG_LENGTHS.length);

    private record Dancer(String displayName, int score) {
    }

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

    public synchronized void setScore(String username, int score) {
        Dancer dancer = dancers.get(username);
        if(dancer == null || score <= dancer.score()) {
            return;
        }

        dancers.put(username, new Dancer(dancer.displayName(), Math.min(score, MAX_SCORE)));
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
        queue.forEach((username, displayName) -> dancers.put(username, new Dancer(displayName, 0)));
        queue.clear();

        int song = nextSong;
        nextSong = (nextSong + 1) % SONG_LENGTHS.length;
        scheduleRound(SONG_LENGTHS[song] + RESULT_WAIT);

        int seed = ThreadLocalRandom.current().nextInt(Integer.MAX_VALUE);
        dancers.keySet().forEach(username -> send(username, Map.of("action", "start", "song", song, "seed", seed)));
        sendScores("scores");
    }

    private void sendScores(String action) {
        List<Map<String, Object>> scores = new ArrayList<>();
        dancers.forEach((username, dancer) -> scores.add(Map.of("username", username, "name", dancer.displayName(), "score", dancer.score())));
        dancers.keySet().forEach(username -> send(username, Map.of("action", action, "scores", scores)));
    }

    private void send(String username, Map<String, Object> message) {
        Messenger.sendToPlayer(world, username, "dance_contest", message);
    }
}
