package org.awesome.game.cardjitsu.snow;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Random;
import java.util.Set;
import java.util.stream.IntStream;

public class SnowTuskTurn {
    private static final int ICICLE_FALL = 800;
    private static final int COLUMN_DELAY = 90;
    private static final int MAX_ICICLES = 6;

    private enum Attack { PUSH, RANDOM_ICICLES, ICICLE_ROWS }

    private final SnowBoard board;
    private final SnowSteps steps;
    private final SnowHealth health;
    private final Random random = new Random();
    private Attack attack = random.nextBoolean() ? Attack.PUSH : Attack.RANDOM_ICICLES;
    private int icicleRow;

    public SnowTuskTurn(SnowBoard board, SnowSteps steps, SnowHealth health) {
        this.board = board;
        this.steps = steps;
        this.health = health;
    }

    public void play(SnowTusk tusk) {
        if(tusk.isStunned() || board.getStandingNinjas().isEmpty()) {
            return;
        }

        switch(attack) {
            case PUSH -> pushNinjas(tusk);
            case RANDOM_ICICLES -> dropRandomIcicles(tusk);
            case ICICLE_ROWS -> dropIcicleRows(tusk);
        }

        steps.waitForAnimations();
        attack = pickNextAttack(tusk);
    }

    private Attack pickNextAttack(SnowTusk tusk) {
        if(attack != Attack.ICICLE_ROWS) {
            return Attack.ICICLE_ROWS;
        }

        int distance = board.getStandingNinjas().stream().mapToInt(ninja -> tusk.tile().distanceTo(ninja.tile())).min().orElse(SnowBoard.COLUMNS);
        double pushChance = Math.abs(1 - (distance - 1) / 7.0);

        return random.nextDouble() <= pushChance ? Attack.PUSH : Attack.RANDOM_ICICLES;
    }

    private void pushNinjas(SnowTusk tusk) {
        List<Map<String, Object>> moves = new ArrayList<>();
        List<SnowNinja> ninjas = board.ninjas().stream().sorted(Comparator.comparingInt(ninja -> ninja.tile().x())).toList();
        for(SnowNinja ninja : ninjas) {
            ninja.setTile(findPushedTile(ninja.tile()));
            moves.add(Map.of("id", ninja.id(), "x", ninja.tile().x(), "y", ninja.tile().y()));
        }

        steps.add("tusk_push", Map.of("moves", moves));
        board.getStandingNinjas().forEach(ninja -> health.hurt(ninja, tusk.attack()));
    }

    private SnowTile findPushedTile(SnowTile tile) {
        return IntStream.range(0, tile.x()).mapToObj(x -> new SnowTile(x, tile.y())).filter(board::isFree).findFirst().orElse(tile);
    }

    private void dropRandomIcicles(SnowTusk tusk) {
        int playing = (int) board.ninjas().stream().filter(SnowNinja::isPlaying).count();
        Set<SnowTile> tiles = new HashSet<>(pickSome(board.tiles(), MAX_ICICLES - playing));
        if(random.nextDouble() <= playing / 10.0 + 0.2) {
            tiles.addAll(pickSome(board.ninjas().stream().filter(SnowNinja::isPlaying).map(SnowNinja::tile).toList(), playing));
        }

        steps.add("tusk_summon", tusk);
        dropIcicles(List.copyOf(tiles));
        steps.add("pause", Map.of("time", ICICLE_FALL));
        hitTiles(List.copyOf(tiles), tusk.attack());
    }

    private <T> List<T> pickSome(List<T> all, int limit) {
        List<T> shuffled = new ArrayList<>(all);
        Collections.shuffle(shuffled);

        return shuffled.subList(0, random.nextInt(1, limit + 1));
    }

    private void dropIcicleRows(SnowTusk tusk) {
        List<List<SnowTile>> columns = IntStream.range(0, SnowBoard.COLUMNS)
            .map(column -> SnowBoard.COLUMNS - 1 - column)
            .mapToObj(x -> List.of(new SnowTile(x, icicleRow), new SnowTile(x, icicleRow + 1)))
            .toList();

        steps.add("tusk_summon", tusk);
        for(List<SnowTile> tiles : columns) {
            dropIcicles(tiles);
            steps.add("pause", Map.of("time", COLUMN_DELAY));
        }

        for(List<SnowTile> tiles : columns) {
            hitTiles(tiles, tusk.attack());
            steps.add("pause", Map.of("time", COLUMN_DELAY));
        }

        icicleRow = (icicleRow + 1) % (SnowBoard.ROWS - 1);
    }

    private void dropIcicles(List<SnowTile> tiles) {
        steps.add("icicles", Map.of("tiles", tiles.stream().map(SnowTile::toList).toList()));
    }

    private void hitTiles(List<SnowTile> tiles, int damage) {
        tiles.stream().map(board::getStandingNinja).filter(Objects::nonNull).forEach(ninja -> health.hurt(ninja, damage));
    }
}
