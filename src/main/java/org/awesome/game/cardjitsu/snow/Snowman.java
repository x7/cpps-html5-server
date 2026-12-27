package org.awesome.game.cardjitsu.snow;

public class Snowman extends SnowEnemy {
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

    private final Kind kind;

    public Snowman(String id, Kind kind) {
        super(id, kind.name().toLowerCase(), kind.health, kind.range, kind.attack, kind.moves);
        this.kind = kind;
    }

    public Kind kind() {
        return kind;
    }
}
