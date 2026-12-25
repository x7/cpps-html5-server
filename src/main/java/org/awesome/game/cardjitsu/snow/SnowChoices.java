package org.awesome.game.cardjitsu.snow;

import org.awesome.game.cardjitsu.Card;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Stream;

public class SnowChoices {
    private static final String MOVE = "move";
    private static final String BLOCKED = "no_move";
    private static final String HEAL = "heal";
    private static final String ATTACK = "attack";

    private final SnowBoard board;

    public SnowChoices(SnowBoard board) {
        this.board = board;
    }

    public void clickTile(SnowNinja ninja, SnowTile tile) {
        if(ninja.card() != null) {
            placeCard(ninja, tile);
            return;
        }

        if(ninja.isDown() || ninja.usesReviveCard()) {
            return;
        }

        if(tile.equals(ninja.ghost())) {
            ninja.setGhost(null);
            ninja.setTarget(null);
            return;
        }

        if(board.isFree(tile) && tile.distanceTo(ninja.tile()) <= ninja.moves()) {
            ninja.setGhost(tile);
            ninja.setTarget(null);
        }
    }

    private void placeCard(SnowNinja ninja, SnowTile tile) {
        if(board.contains(tile) && tile.distanceTo(ninja.plannedTile()) <= ninja.range()) {
            ninja.setCardTile(tile);
        }
    }

    public void clickTarget(SnowNinja ninja, SnowTile tile) {
        SnowFighter fighter = board.getFighter(tile);
        boolean canAim = ninja.card() == null && !ninja.usesReviveCard();
        if(fighter == null || !canAim || getTargetType(ninja, fighter) == null) {
            return;
        }

        ninja.setTarget(ninja.target() == fighter ? null : fighter);
    }

    public void clickCard(SnowNinja ninja, int cardId) {
        Card card = ninja.player().findCard(cardId);
        if(card == null || ninja.isDown()) {
            return;
        }

        ninja.setReviving(false);
        ninja.setTarget(null);
        ninja.pickCard(ninja.card() == card ? null : card);
    }

    public void clickReviveCard(SnowNinja ninja) {
        if(!ninja.player().hasReviveCard()) {
            return;
        }

        ninja.pickCard(null);
        ninja.setTarget(null);
        ninja.setReviving(!ninja.usesReviveCard());
    }

    public Map<String, Object> getOptions(SnowNinja ninja) {
        return Map.of(
            "type", "options",
            "tiles", getTiles(ninja),
            "targets", getTargets(ninja),
            "card", ninja.card() == null ? 0 : ninja.card().id(),
            "revive", ninja.usesReviveCard()
        );
    }

    private List<Map<String, Object>> getTiles(SnowNinja ninja) {
        if(ninja.player().isReady() || ninja.isDown() || ninja.usesReviveCard()) {
            return List.of();
        }

        if(ninja.card() != null) {
            return board.getTilesInRange(ninja.plannedTile(), ninja.range()).stream().map(tile -> createOption(tile, ATTACK)).toList();
        }

        List<Map<String, Object>> tiles = new ArrayList<>();
        for(SnowTile tile : board.getTilesInRange(ninja.tile(), ninja.moves())) {
            tiles.add(createOption(tile, getTileType(ninja, tile)));
        }

        return tiles;
    }

    private String getTileType(SnowNinja ninja, SnowTile tile) {
        if(board.isFree(tile) || tile.equals(ninja.ghost()) || tile.equals(ninja.tile())) {
            return MOVE;
        }

        return board.getNinja(tile) instanceof SnowNinja other && needsHelp(ninja, other) ? HEAL : BLOCKED;
    }

    private static boolean needsHelp(SnowNinja ninja, SnowNinja other) {
        boolean canHeal = other.isDown() || ninja.element() == SnowElement.SNOW;

        return other != ninja && other.isPlaying() && canHeal && other.health() < other.maxHealth();
    }

    private List<Map<String, Object>> getTargets(SnowNinja ninja) {
        if(ninja.isDown() || ninja.card() != null || ninja.usesReviveCard()) {
            return List.of();
        }

        return Stream.<SnowFighter>concat(board.ninjas().stream(), board.enemies().stream())
            .filter(fighter -> getTargetType(ninja, fighter) != null)
            .filter(fighter -> !ninja.player().isReady() || fighter == ninja.target())
            .map(fighter -> Map.<String, Object>of(
                "x", fighter.tile().x(),
                "y", fighter.tile().y(),
                "kind", getTargetType(ninja, fighter),
                "selected", fighter == ninja.target()
            ))
            .toList();
    }

    private String getTargetType(SnowNinja ninja, SnowFighter fighter) {
        SnowTile from = ninja.plannedTile();
        int distance = from.distanceTo(fighter.tile());
        if(fighter instanceof SnowNinja other) {
            boolean isNear = other.isDown() ? from.isAround(other.tile()) : distance <= ninja.range();

            return isNear && needsHelp(ninja, other) ? HEAL : null;
        }

        return distance <= ninja.range() ? ATTACK : null;
    }

    private static Map<String, Object> createOption(SnowTile tile, String kind) {
        return Map.of("x", tile.x(), "y", tile.y(), "kind", kind);
    }
}
