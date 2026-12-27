package org.awesome.game.cardjitsu.snow;

import java.util.List;

public record SnowTile(int x, int y) {
    public int distanceTo(SnowTile other) {
        return Math.abs(x - other.x) + Math.abs(y - other.y);
    }

    public boolean isAround(SnowTile other) {
        return !equals(other) && Math.abs(x - other.x) <= 1 && Math.abs(y - other.y) <= 1;
    }

    public boolean isNear(SnowTile other) {
        return equals(other) || isAround(other);
    }

    public SnowTile move(int columns, int rows) {
        return new SnowTile(x + columns, y + rows);
    }

    public boolean isBetween(SnowTile from, SnowTile to) {
        boolean inLine = (to.x - from.x) * (y - from.y) == (x - from.x) * (to.y - from.y);
        boolean inColumns = Math.min(from.x, to.x) <= x && x <= Math.max(from.x, to.x);
        boolean inRows = Math.min(from.y, to.y) <= y && y <= Math.max(from.y, to.y);

        return inLine && inColumns && inRows;
    }

    public List<Integer> toList() {
        return List.of(x, y);
    }
}
