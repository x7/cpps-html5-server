package org.awesome.game.cardjitsu.snow;

import java.util.Map;

public class SnowEnemy extends SnowFighter {
    public enum Kind {
        SLY(30, 3, 3, 3),
        SCRAP(45, 2, 8, 2),
        TANK(60, 1, 10, 1);

        private final int health;
        private final int range;
        private final int attack;
        private final int moves;

        Kind(int health, int range, int attack, int moves) {
            this.health = health;
            this.range = range;
            this.attack = attack;
            this.moves = moves;
        }
    }

    private static final int FLAME_ROUNDS = 2;
    private static final int NO_FLAME = -1;

    private final Kind kind;
    private boolean stunned;
    private int flameRounds = NO_FLAME;

    public SnowEnemy(String id, Kind kind) {
        super(id, kind.health, kind.range, kind.attack, kind.moves);
        this.kind = kind;
    }

    public Kind kind() {
        return kind;
    }

    public boolean isStunned() {
        return stunned;
    }

    public void setStunned(boolean stunned) {
        this.stunned = stunned;
    }

    public boolean isBurning() {
        return flameRounds != NO_FLAME;
    }

    public void setOnFire() {
        flameRounds = FLAME_ROUNDS;
    }

    public boolean burnsOut() {
        flameRounds--;

        return flameRounds == NO_FLAME;
    }

    public Map<String, Object> toMap() {
        return Map.of("id", id(), "kind", kind.name().toLowerCase(), "x", tile().x(), "y", tile().y());
    }
}
