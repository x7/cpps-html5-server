package org.awesome.game.puffles;

import org.awesome.dto.PuffleData;

import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;
import java.util.function.UnaryOperator;

public record PuffleCare(int cost, UnaryOperator<PuffleData> effect) {
    public static final int MAX_STAT = 100;

    public static final Map<String, PuffleCare> ACTIONS = Map.of(
        "play", new PuffleCare(0, puffle -> change(puffle, 10, -random(10, 25), -random(10, 25))),
        "rest", new PuffleCare(0, puffle -> change(puffle, 0, 0, random(15, 40))),
        "feed", new PuffleCare(10, puffle -> change(puffle, 0, random(15, 40), 0)),
        "bath", new PuffleCare(5, puffle -> change(puffle, random(15, 40), 0, random(5, 15))),
        "gum", new PuffleCare(5, puffle -> change(puffle, 0, random(5, 15), 0)),
        "cookie", new PuffleCare(5, puffle -> change(puffle, 0, random(5, 15), 0)),
        "superplay", new PuffleCare(0, puffle -> change(puffle, 25, -random(10, 20), -random(10, 20)))
    );

    public static final Map<String, PuffleCare> INTERACTIONS = Map.of(
        "play", new PuffleCare(0, puffle -> change(puffle, 20, -random(15, 25), -random(15, 25))),
        "rest", new PuffleCare(0, puffle -> change(puffle, 0, 0, random(20, 50))),
        "feed", new PuffleCare(10, puffle -> change(puffle, 0, random(20, 50), 0))
    );

    private static final Map<String, Integer> FRAMES = Map.of("rest", 25, "feed", 31, "bath", 34, "gum", 29, "cookie", 30, "superplay", 28);
    private static final int NORMAL_PLAY = 27;
    private static final int SUPER_PLAY = 28;
    private static final int GREAT_PLAY = 35;

    public PuffleCare free() {
        return new PuffleCare(0, effect);
    }

    public static boolean canPlay(PuffleData puffle) {
        return puffle.rest() >= 20 && puffle.health() >= 10;
    }

    public static boolean canWalk(PuffleData puffle) {
        return puffle.rest() >= 20 && puffle.hunger() >= 40;
    }

    public static int getFrame(String action, PuffleData before) {
        if(!"play".equals(action)) {
            return FRAMES.get(action);
        }

        if(before.rest() > 80) {
            return SUPER_PLAY;
        }

        return ThreadLocalRandom.current().nextBoolean() ? NORMAL_PLAY : GREAT_PLAY;
    }

    public static PuffleData change(PuffleData puffle, int health, int hunger, int rest) {
        return puffle.withStats(clamp(puffle.health() + health), clamp(puffle.hunger() + hunger), clamp(puffle.rest() + rest));
    }

    private static int clamp(int value) {
        return Math.max(0, Math.min(MAX_STAT, value));
    }

    private static int random(int min, int max) {
        return ThreadLocalRandom.current().nextInt(min, max + 1);
    }
}
