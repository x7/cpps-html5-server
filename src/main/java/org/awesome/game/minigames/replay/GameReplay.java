package org.awesome.game.minigames.replay;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.HashSet;
import java.util.Set;
import java.util.concurrent.TimeUnit;

// plays a game again with the inputs the client recorded, every run has to stay in step with its game in the client
public abstract class GameReplay {
    private static final int MAX_LAG = 30;

    private final long startedAt = System.nanoTime();
    private final double stepsPerSecond;
    private final Set<Integer> stamps = new HashSet<>();
    private long steps;
    private boolean stopped;

    protected GameReplay(double stepsPerSecond) {
        this.stepsPerSecond = stepsPerSecond;
    }

    public static GameReplay create(int gameId, boolean member, boolean puffle) {
        return switch(gameId) {
            case 900 -> new AstroRun(member);
            case 901 -> new BeansRun();
            case 902 -> new RoundupRun();
            case 905 -> new CartRun(puffle);
            case 906 -> new JetpackRun(puffle);
            case 909 -> new ThinIceRun(member);
            case 910 -> new PizzatronRun();
            default -> null;
        };
    }

    protected abstract void step(JsonNode input);

    protected abstract void event(String name, JsonNode move);

    protected abstract int findScore();

    public synchronized int getScore() {
        return findScore();
    }

    public synchronized boolean hasStamp(int stampId) {
        return stamps.contains(stampId);
    }

    protected void addStamp(Integer stampId) {
        if(stampId != null) {
            stamps.add(stampId);
        }
    }

    public synchronized String play(Object data) {
        if(stopped) {
            return null;
        }

        for(JsonNode move : JsonUtil.objectMapper.valueToTree(data)) {
            String problem = playMove(move);
            if(problem != null) {
                stopped = true;
                return problem;
            }
        }

        return null;
    }

    // either [steps, input] for an input that was held, or ["name", ...] for something that happened in between
    private String playMove(JsonNode move) {
        JsonNode first = move.path(0);
        if(first.isTextual()) {
            event(first.asText(), move);
            return null;
        }

        int count = first.asInt();
        steps += Math.max(count, 0);
        double played = steps / stepsPerSecond;
        long seconds = TimeUnit.NANOSECONDS.toSeconds(System.nanoTime() - startedAt);
        if(count < 1 || played > seconds + MAX_LAG) {
            return "played " + (long) played + " seconds in " + seconds;
        }

        for(int i = 0; i < count; i++) {
            step(move.path(1));
        }

        return null;
    }
}
