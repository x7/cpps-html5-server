package org.awesome.game.cardjitsu.snow;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.ThreadLocalRandom;
import java.util.stream.Stream;

public class SnowmanTurn {
    private final SnowBoard board;
    private final SnowSteps steps;
    private final SnowHealth health;

    public SnowmanTurn(SnowBoard board, SnowSteps steps, SnowHealth health) {
        this.board = board;
        this.steps = steps;
        this.health = health;
    }

    public void play(Snowman snowman) {
        if(snowman.isStunned() || board.getStandingNinjas().isEmpty()) {
            return;
        }

        Map<SnowTile, Integer> damageByMove = getDamageByMove(snowman);
        SnowTile move = damageByMove.isEmpty() ? findClosestMove(snowman) : pickStrongestMove(damageByMove);
        if(move == null) {
            return;
        }

        if(!move.equals(snowman.tile())) {
            snowman.setTile(move);
            steps.add("move", Map.of("id", snowman.id(), "x", move.x(), "y", move.y()));
            steps.waitForAnimations();
        }

        if(!damageByMove.isEmpty()) {
            attack(snowman, findTarget(snowman, move));
            steps.waitForAnimations();
        }
    }

    private Map<SnowTile, Integer> getDamageByMove(Snowman snowman) {
        Map<SnowTile, Integer> damageByMove = new HashMap<>();
        List<SnowTile> moves = new ArrayList<>(board.getReachableTiles(snowman.tile(), snowman.moves()));
        moves.add(snowman.tile());
        for(SnowTile move : moves) {
            SnowNinja target = findTarget(snowman, move);
            if(target != null) {
                damageByMove.put(move, guessDamage(snowman, move, target));
            }
        }

        return damageByMove;
    }

    private static SnowTile pickStrongestMove(Map<SnowTile, Integer> damageByMove) {
        int mostDamage = damageByMove.values().stream().max(Integer::compare).orElseThrow();
        List<SnowTile> moves = damageByMove.keySet().stream().filter(move -> damageByMove.get(move) == mostDamage).toList();

        return moves.get(ThreadLocalRandom.current().nextInt(moves.size()));
    }

    private SnowTile findClosestMove(Snowman snowman) {
        List<SnowTile> moves = board.getReachableTiles(snowman.tile(), snowman.moves());

        return board.getStandingNinjas().stream()
            .map(ninja -> moves.stream().min(Comparator.comparing(ninja.tile()::distanceTo)).orElse(null))
            .filter(Objects::nonNull)
            .min(Comparator.comparing(snowman.tile()::distanceTo))
            .orElse(null);
    }

    private SnowNinja findTarget(Snowman snowman, SnowTile from) {
        return board.getStandingNinjas().stream()
            .filter(ninja -> board.canReach(from, ninja.tile(), snowman.range()))
            .max(Comparator.comparingInt((SnowNinja ninja) -> guessDamage(snowman, from, ninja)).thenComparing(ninja -> -ninja.tile().x()).thenComparing(ninja -> -ninja.tile().y()))
            .orElse(null);
    }

    private int guessDamage(Snowman snowman, SnowTile from, SnowNinja target) {
        return switch(snowman.kind()) {
            case SLY -> snowman.attack();
            case SCRAP -> snowman.attack() + snowman.attack() / 2 * countNinjasBeside(target);
            case TANK -> snowman.attack() + snowman.attack() / 2 * countSweptNinjas(from, target.tile());
        };
    }

    private int countNinjasBeside(SnowNinja target) {
        return (int) board.getStandingNinjas().stream().filter(ninja -> ninja != target && board.canReach(target.tile(), ninja.tile(), 1)).count();
    }

    private int countSweptNinjas(SnowTile from, SnowTile target) {
        return (int) getSweptTiles(from, target, from).stream().filter(tile -> board.getNinja(tile) != null).count();
    }

    private static List<SnowTile> getSweptTiles(SnowTile from, SnowTile target, SnowTile middle) {
        if(from.x() == target.x()) {
            return List.of(middle.move(-1, 0), middle.move(1, 0));
        }

        return List.of(middle.move(0, -1), middle.move(0, 1));
    }

    private void attack(Snowman snowman, SnowNinja target) {
        steps.add("attack", Map.of("id", snowman.id(), "target", target.id(), "x", target.tile().x(), "y", target.tile().y()));
        switch(snowman.kind()) {
            case SLY -> health.hurt(target, snowman.attack() + snowman.tile().distanceTo(target.tile()) - 1);
            case SCRAP -> attackAround(snowman, target);
            case TANK -> sweep(snowman, target);
        }
    }

    private void attackAround(Snowman snowman, SnowNinja target) {
        SnowTile center = target.tile();
        health.hurt(target, snowman.attack());
        steps.add("scrap_impact", center);

        List<SnowNinja> ninjasAround = board.getStandingNinjas().stream().filter(ninja -> ninja.tile().isAround(center)).toList();
        for(SnowNinja ninja : ninjasAround) {
            health.hurt(ninja, snowman.attack() / 2);
            steps.add("explosion", ninja.tile());
        }

        steps.add("scrap_field", center);
    }

    private void sweep(Snowman snowman, SnowNinja target) {
        SnowTile center = target.tile();
        health.hurt(target, snowman.attack());

        List<SnowTile> sweptTiles = getSweptTiles(snowman.tile(), center, center);
        sweptTiles.stream().map(board::getStandingNinja).filter(Objects::nonNull).toList().forEach(ninja -> health.hurt(ninja, snowman.attack() / 2));
        steps.add("tank_swipe", Map.of(
            "x", center.x(),
            "y", center.y(),
            "sideways", snowman.tile().x() == center.x(),
            "tiles", Stream.concat(sweptTiles.stream(), Stream.of(center)).filter(board::contains).map(SnowTile::toList).toList()
        ));
    }
}
