package org.awesome.game.cardjitsu.snow;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.ThreadLocalRandom;
import java.util.stream.Stream;

public class SnowEnemyTurn {
    private final SnowBoard board;
    private final SnowSteps steps;
    private final SnowHealth health;

    public SnowEnemyTurn(SnowBoard board, SnowSteps steps, SnowHealth health) {
        this.board = board;
        this.steps = steps;
        this.health = health;
    }

    public void play(SnowEnemy enemy) {
        if(enemy.isStunned() || board.getStandingNinjas().isEmpty()) {
            return;
        }

        Map<SnowTile, Integer> damageByMove = getDamageByMove(enemy);
        SnowTile move = damageByMove.isEmpty() ? findClosestMove(enemy) : pickStrongestMove(damageByMove);
        if(move == null) {
            return;
        }

        if(!move.equals(enemy.tile())) {
            enemy.setTile(move);
            steps.add("move", Map.of("id", enemy.id(), "x", move.x(), "y", move.y()));
            steps.waitForAnimations();
        }

        if(!damageByMove.isEmpty()) {
            attack(enemy, findTarget(enemy, move));
            steps.waitForAnimations();
        }
    }

    private Map<SnowTile, Integer> getDamageByMove(SnowEnemy enemy) {
        Map<SnowTile, Integer> damageByMove = new HashMap<>();
        List<SnowTile> moves = new ArrayList<>(board.getReachableTiles(enemy.tile(), enemy.moves()));
        moves.add(enemy.tile());
        for(SnowTile move : moves) {
            SnowNinja target = findTarget(enemy, move);
            if(target != null) {
                damageByMove.put(move, guessDamage(enemy, move, target));
            }
        }

        return damageByMove;
    }

    private static SnowTile pickStrongestMove(Map<SnowTile, Integer> damageByMove) {
        int mostDamage = damageByMove.values().stream().max(Integer::compare).orElseThrow();
        List<SnowTile> moves = damageByMove.keySet().stream().filter(move -> damageByMove.get(move) == mostDamage).toList();

        return moves.get(ThreadLocalRandom.current().nextInt(moves.size()));
    }

    private SnowTile findClosestMove(SnowEnemy enemy) {
        List<SnowTile> moves = board.getReachableTiles(enemy.tile(), enemy.moves());

        return board.getStandingNinjas().stream()
            .map(ninja -> moves.stream().min(Comparator.comparing(ninja.tile()::distanceTo)).orElse(null))
            .filter(Objects::nonNull)
            .min(Comparator.comparing(enemy.tile()::distanceTo))
            .orElse(null);
    }

    private SnowNinja findTarget(SnowEnemy enemy, SnowTile from) {
        return board.getStandingNinjas().stream()
            .filter(ninja -> board.canReach(from, ninja.tile(), enemy.range()))
            .max(Comparator.comparingInt((SnowNinja ninja) -> guessDamage(enemy, from, ninja)).thenComparing(ninja -> -ninja.tile().x()).thenComparing(ninja -> -ninja.tile().y()))
            .orElse(null);
    }

    private int guessDamage(SnowEnemy enemy, SnowTile from, SnowNinja target) {
        return switch(enemy.kind()) {
            case SLY -> enemy.attack();
            case SCRAP -> enemy.attack() + enemy.attack() / 2 * countNinjasBeside(target);
            case TANK -> enemy.attack() + enemy.attack() / 2 * countSweptNinjas(from, target.tile());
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

    private void attack(SnowEnemy enemy, SnowNinja target) {
        steps.add("attack", Map.of("id", enemy.id(), "target", target.id(), "x", target.tile().x(), "y", target.tile().y()));
        switch(enemy.kind()) {
            case SLY -> health.hurt(target, enemy.attack() + enemy.tile().distanceTo(target.tile()) - 1);
            case SCRAP -> attackAround(enemy, target);
            case TANK -> sweep(enemy, target);
        }
    }

    private void attackAround(SnowEnemy enemy, SnowNinja target) {
        SnowTile center = target.tile();
        health.hurt(target, enemy.attack());
        steps.add("scrap_impact", center);

        List<SnowNinja> ninjasAround = board.getStandingNinjas().stream().filter(ninja -> ninja.tile().isAround(center)).toList();
        for(SnowNinja ninja : ninjasAround) {
            health.hurt(ninja, enemy.attack() / 2);
            steps.add("explosion", ninja.tile());
        }

        steps.add("scrap_field", center);
    }

    private void sweep(SnowEnemy enemy, SnowNinja target) {
        SnowTile center = target.tile();
        health.hurt(target, enemy.attack());

        List<SnowTile> sweptTiles = getSweptTiles(enemy.tile(), center, center);
        sweptTiles.stream().map(board::getStandingNinja).filter(Objects::nonNull).toList().forEach(ninja -> health.hurt(ninja, enemy.attack() / 2));
        steps.add("tank_swipe", Map.of(
            "x", center.x(),
            "y", center.y(),
            "sideways", enemy.tile().x() == center.x(),
            "tiles", Stream.concat(sweptTiles.stream(), Stream.of(center)).filter(board::contains).map(SnowTile::toList).toList()
        ));
    }
}
