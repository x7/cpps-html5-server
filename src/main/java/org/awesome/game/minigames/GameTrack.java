package org.awesome.game.minigames;

import com.fasterxml.jackson.databind.JsonNode;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.TimeUnit;

public class GameTrack {
    private static final int SPARE_SECONDS = 10;
    // a frozen connection is dropped after 30 seconds
    private static final int MAX_LAG = 30;

    private final JsonNode earnings;
    private final int pointsPerScore;
    private final long startedAt = System.nanoTime();
    private final Map<String, Earning> earned = new HashMap<>();
    private final Map<String, Integer> spent = new HashMap<>();
    private long lastCheckpoint = startedAt;

    private record Earning(int count, int points) {
        private static final Earning NONE = new Earning(0, 0);
    }

    public GameTrack(JsonNode game) {
        earnings = game.path("earnings");
        pointsPerScore = game.path("pointsPerScore").asInt(1);
    }

    public boolean isTracked() {
        return !earnings.isMissingNode();
    }

    public synchronized String addCheckpoint(int played, Map<?, ?> data) {
        if(!isTracked()) {
            return null;
        }

        // the join can arrive late, so the server clock starts behind
        long lag = Math.max(SPARE_SECONDS, played - getSeconds(startedAt));
        if(lag > MAX_LAG) {
            return "played " + played + " seconds in " + getSeconds(startedAt);
        }

        Map<String, Earning> update = new HashMap<>();
        for(Map.Entry<?, ?> entry : data.entrySet()) {
            String type = String.valueOf(entry.getKey());
            Earning earning = readEarning(entry.getValue());
            if(earning == null || !earnings.has(type)) {
                return "earned " + type + ", which isn't in the game";
            }

            update.put(type, earning);
        }

        long total = update.values().stream().mapToLong(Earning::count).sum();
        for(Map.Entry<String, Earning> entry : update.entrySet()) {
            String problem = findProblem(entry.getKey(), entry.getValue(), total, lag);
            if(problem != null) {
                return problem;
            }
        }

        earned.putAll(update);
        lastCheckpoint = System.nanoTime();

        return null;
    }

    private Earning readEarning(Object value) {
        if(value instanceof Map<?, ?> data && data.get("count") instanceof Number count && data.get("points") instanceof Number points) {
            return new Earning(count.intValue(), points.intValue());
        }

        return null;
    }

    private String findProblem(String type, Earning earning, long total, long lag) {
        JsonNode rule = earnings.path(type);
        long maxPoints = rule.path("points").asInt() + rule.path("growth").asInt() * total;
        Earning before = earned.getOrDefault(type, Earning.NONE);
        long count = (long) earning.count() - before.count();
        long points = (long) earning.points() - before.points();
        long seconds = getSeconds(lastCheckpoint);
        if(count < 0 || points < 0 || points > count * maxPoints) {
            return points + " points for " + count + " " + type;
        }

        int perMinute = rule.path("perMinute").asInt();
        if(isTooFast(count, perMinute, seconds + SPARE_SECONDS) || isTooFast(earning.count(), perMinute, getSeconds(startedAt) + lag)) {
            return earning.count() + " " + type + " in " + getSeconds(startedAt) + " seconds";
        }

        return null;
    }

    public synchronized int getMaxScore() {
        int points = earned.values().stream().mapToInt(Earning::points).sum();

        return points / pointsPerScore + 1;
    }

    public synchronized int countEarned(String type) {
        return earned.getOrDefault(type, Earning.NONE).count();
    }

    public synchronized int getPoints(String type) {
        return earned.getOrDefault(type, Earning.NONE).points();
    }

    // saved progress can only use up what was earned in this game
    public synchronized boolean spend(String type, int amount) {
        int total = spent.getOrDefault(type, 0) + amount;
        if(total > earned.getOrDefault(type, Earning.NONE).count()) {
            return false;
        }

        spent.put(type, total);

        return true;
    }

    private static boolean isTooFast(long count, long perMinute, long seconds) {
        return (count - 1) * 60 > perMinute * seconds;
    }

    private static long getSeconds(long since) {
        return TimeUnit.NANOSECONDS.toSeconds(System.nanoTime() - since);
    }
}
