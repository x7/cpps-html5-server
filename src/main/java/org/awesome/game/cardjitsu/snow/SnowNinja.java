package org.awesome.game.cardjitsu.snow;

import org.awesome.game.cardjitsu.Card;

import java.util.HashMap;
import java.util.Map;

public class SnowNinja extends SnowFighter {
    private final SnowPlayer player;
    private SnowTile ghost;
    private Card card;
    private SnowTile cardTile;
    private boolean reviving;
    private SnowFighter target;
    private boolean shielded;
    private boolean raging;
    private int heals;

    public SnowNinja(SnowPlayer player) {
        super(player.element().id(), player.element().health(), player.element().range(), player.element().attack(), player.element().moves());
        this.player = player;
    }

    public SnowPlayer player() {
        return player;
    }

    public SnowElement element() {
        return player.element();
    }

    public boolean isPlaying() {
        return !player.hasLeft();
    }

    public SnowTile ghost() {
        return ghost;
    }

    public void setGhost(SnowTile ghost) {
        this.ghost = ghost;
    }

    public SnowTile plannedTile() {
        return ghost == null ? tile() : ghost;
    }

    public Card card() {
        return card;
    }

    public void pickCard(Card pickedCard) {
        card = pickedCard;
        cardTile = null;
    }

    public SnowTile cardTile() {
        return cardTile;
    }

    public void setCardTile(SnowTile tile) {
        cardTile = tile;
    }

    public boolean hasPlacedCard() {
        return cardTile != null;
    }

    public boolean usesReviveCard() {
        return reviving;
    }

    public void setReviving(boolean reviving) {
        this.reviving = reviving;
    }

    public SnowFighter target() {
        return target;
    }

    public void setTarget(SnowFighter target) {
        this.target = target;
    }

    public boolean isShielded() {
        return shielded;
    }

    public void setShielded(boolean shielded) {
        this.shielded = shielded;
    }

    public boolean isRaging() {
        return raging;
    }

    public void setRaging(boolean raging) {
        this.raging = raging;
    }

    public int addHeal() {
        heals++;

        return heals;
    }

    public void clearChoices() {
        ghost = null;
        target = null;
        reviving = false;
        pickCard(null);
    }

    public Map<String, Object> toMap() {
        return Map.of("id", id(), "name", player.displayName(), "x", tile().x(), "y", tile().y());
    }

    public Map<String, Object> getChoices() {
        Map<String, Object> choices = new HashMap<>();
        choices.put("id", id());
        choices.put("ghost", ghost == null ? null : ghost.toList());
        choices.put("card", cardTile == null ? null : cardTile.toList());
        choices.put("revive", reviving ? plannedTile().toList() : null);
        choices.put("ready", player.isReady());

        return choices;
    }
}
