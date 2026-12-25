package org.awesome.game.cardjitsu.snow;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;
import java.util.stream.Stream;

public class SnowBoard {
    private static final int COLUMNS = 9;
    private static final int ROWS = 5;
    private static final int ENEMY_COLUMNS = 2;
    private static final List<SnowTile> ROCKS = List.of(new SnowTile(2, 0), new SnowTile(6, 0), new SnowTile(2, 4), new SnowTile(6, 4));

    private final List<SnowTile> tiles = new ArrayList<>();
    private final List<SnowNinja> ninjas;
    private final List<SnowEnemy> enemies = new ArrayList<>();

    public SnowBoard(List<SnowNinja> ninjas) {
        this.ninjas = new ArrayList<>(ninjas);
        for(int column = 0; column < COLUMNS; column++) {
            addColumn(column);
        }
    }

    private void addColumn(int column) {
        for(int row = 0; row < ROWS; row++) {
            tiles.add(new SnowTile(column, row));
        }
    }

    public List<SnowNinja> ninjas() {
        return ninjas;
    }

    public List<SnowEnemy> enemies() {
        return enemies;
    }

    public boolean contains(SnowTile tile) {
        return tiles.contains(tile);
    }

    public boolean isFree(SnowTile tile) {
        boolean hasGhost = ninjas.stream().anyMatch(ninja -> tile.equals(ninja.ghost()));

        return contains(tile) && !ROCKS.contains(tile) && !hasGhost && getFighter(tile) == null;
    }

    public SnowFighter getFighter(SnowTile tile) {
        return Stream.concat(ninjas.stream(), enemies.stream()).filter(fighter -> tile.equals(fighter.tile())).findFirst().orElse(null);
    }

    public SnowNinja getNinja(SnowTile tile) {
        return getFighter(tile) instanceof SnowNinja ninja ? ninja : null;
    }

    public SnowNinja getStandingNinja(SnowTile tile) {
        SnowNinja ninja = getNinja(tile);

        return ninja == null || ninja.isDown() ? null : ninja;
    }

    public List<SnowNinja> getStandingNinjas() {
        return ninjas.stream().filter(ninja -> !ninja.isDown()).toList();
    }

    public List<SnowTile> getTilesInRange(SnowTile center, int range) {
        return tiles.stream().filter(tile -> tile.distanceTo(center) <= range).toList();
    }

    public List<SnowFighter> getFightersAround(SnowTile center) {
        return Stream.<SnowFighter>concat(ninjas.stream(), enemies.stream())
            .filter(fighter -> fighter.tile().equals(center) || fighter.tile().isAround(center))
            .toList();
    }

    public boolean canReach(SnowTile from, SnowTile to, int range) {
        return from.distanceTo(to) <= range && ROCKS.stream().noneMatch(rock -> rock.isBetween(from, to));
    }

    public List<SnowTile> getReachableTiles(SnowTile from, int range) {
        return tiles.stream().filter(tile -> isFree(tile) && canReach(from, tile, range)).toList();
    }

    public void placeEnemy(SnowEnemy enemy) {
        List<SnowTile> freeTiles = tiles.stream().filter(tile -> tile.x() >= COLUMNS - ENEMY_COLUMNS && isFree(tile)).toList();
        enemy.setTile(freeTiles.get(ThreadLocalRandom.current().nextInt(freeTiles.size())));
        enemies.add(enemy);
    }
}
