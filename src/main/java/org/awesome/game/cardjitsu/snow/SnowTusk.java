package org.awesome.game.cardjitsu.snow;

import java.util.List;

public class SnowTusk extends SnowEnemy {
    private static final int RANGE = 9;
    private static final int ATTACK = 10;
    private static final List<Integer> HEALTH_BY_NINJAS = List.of(300, 500, 800);

    public static final SnowTile TILE = new SnowTile(8, 2);
    public static final List<SnowTile> BODY = List.of(TILE, new SnowTile(7, 1), new SnowTile(8, 1), new SnowTile(7, 2), new SnowTile(7, 3), new SnowTile(8, 3));

    public SnowTusk(int ninjas) {
        super("tusk", "tusk", HEALTH_BY_NINJAS.get(ninjas - 1), RANGE, ATTACK, 0);
        setTile(TILE);
    }

    @Override
    public List<SnowTile> tiles() {
        return BODY;
    }

    public int getDamagePercent() {
        return 100 - (int) Math.ceil(health() * 100.0 / maxHealth());
    }
}
