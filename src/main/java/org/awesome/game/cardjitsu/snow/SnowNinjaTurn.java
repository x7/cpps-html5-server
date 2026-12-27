package org.awesome.game.cardjitsu.snow;

import org.awesome.game.cardjitsu.Card;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.function.BooleanSupplier;
import java.util.stream.Collectors;

public class SnowNinjaTurn {
    private static final int LONG_HEAL = 15;
    private static final int LONGEST_ACTION = 3000;
    private static final int HEAL_DELAY = 400;
    private static final int FLAME_DAMAGE = 3;

    private final SnowBoard board;
    private final SnowSteps steps;
    private final SnowHealth health;
    private final SnowStamps stamps;
    private final BooleanSupplier isFightOver;
    private int combos;

    public SnowNinjaTurn(SnowBoard board, SnowSteps steps, SnowHealth health, SnowStamps stamps, BooleanSupplier isFightOver) {
        this.board = board;
        this.steps = steps;
        this.health = health;
        this.stamps = stamps;
        this.isFightOver = isFightOver;
    }

    public void move() {
        for(SnowNinja ninja : board.ninjas()) {
            if(ninja.ghost() != null) {
                moveNinja(ninja);
            }
        }

        steps.waitForAnimations();
    }

    private void moveNinja(SnowNinja ninja) {
        SnowTile tile = ninja.ghost();
        health.gainStamina(ninja.player());
        ninja.setTile(tile);
        ninja.setGhost(null);
        steps.add("move", Map.of("id", ninja.id(), "x", tile.x(), "y", tile.y()));
    }

    public void act() {
        for(SnowNinja ninja : board.ninjas()) {
            if(isFightOver.getAsBoolean()) {
                return;
            }

            if(ninja.target() != null && ninja.card() == null && !ninja.usesReviveCard()) {
                useTarget(ninja, ninja.target());
                steps.add("wait", Map.of("limit", LONGEST_ACTION));
            }
        }
    }

    private void useTarget(SnowNinja ninja, SnowFighter target) {
        if(target instanceof SnowEnemy enemy && !enemy.isDown()) {
            steps.add("attack", Map.of("id", ninja.id(), "target", enemy.id(), "x", enemy.tile().x(), "y", enemy.tile().y()));
            health.gainStamina(ninja.player());
            health.hurt(enemy, useRage(ninja, enemy));
        }

        if(target instanceof SnowNinja other) {
            help(ninja, other);
        }
    }

    private void help(SnowNinja ninja, SnowNinja other) {
        if(other.isDown()) {
            steps.add("revive_other", ninja);
            return;
        }

        if(ninja.addHeal() >= LONG_HEAL) {
            stamps.give(ninja, SnowStamps.HEAL_15);
        }

        steps.add("heal_other", ninja);
        health.gainStamina(ninja.player());
        steps.add("pause", Map.of("time", HEAL_DELAY));
        health.heal(other, useRage(ninja, other));
    }

    private int useRage(SnowNinja ninja, SnowFighter target) {
        if(!ninja.isRaging()) {
            return ninja.attack();
        }

        ninja.setRaging(false);
        steps.add("use_rage", Map.of("id", ninja.id(), "x", target.tile().x(), "y", target.tile().y()));

        return ninja.attack() * 3 / 2;
    }

    public List<SnowNinja> getCardNinjas() {
        return board.ninjas().stream().filter(SnowNinja::hasPlacedCard).toList();
    }

    public boolean showCombo(List<String> helpers) {
        List<String> elements = new ArrayList<>(getCardNinjas().stream().map(SnowNinja::id).toList());
        elements.addAll(helpers);
        if(elements.size() < 2) {
            return false;
        }

        combos++;
        stamps.onCombo(getCardNinjas().size(), elements.size(), combos);
        steps.add("combo", Map.of("elements", elements));

        return true;
    }

    public void playCards(boolean isCombo) {
        for(SnowNinja ninja : getCardNinjas()) {
            if(isFightOver.getAsBoolean()) {
                return;
            }

            playCard(ninja, isCombo);
            steps.waitForAnimations();
        }
    }

    private void playCard(SnowNinja ninja, boolean isCombo) {
        Card card = ninja.card();
        SnowTile tile = ninja.cardTile();
        List<SnowFighter> targets = board.getFightersAround(tile);
        int playedCards = ninja.player().playCard(card);
        steps.add("card", Map.of("id", ninja.id(), "card", card.id(), "element", card.element(), "value", card.value(), "x", tile.x(), "y", tile.y()));
        if(!ninja.player().hasCards()) {
            steps.addFor(ninja.player(), "no_cards", Map.of());
        }

        useCard(ninja.element(), card.value(), targets, isCombo);
        stamps.onCard(ninja, playedCards, targets, isCombo);
    }

    public void useCard(SnowElement element, int value, List<SnowFighter> targets, boolean isCombo) {
        targets.forEach(target -> useCardOn(element, value, target));
        if(isCombo) {
            addComboEffect(element, targets);
        }
    }

    private void useCardOn(SnowElement element, int value, SnowFighter target) {
        if(target instanceof SnowNinja ninja && element == SnowElement.SNOW && ninja.isPlaying()) {
            health.heal(ninja, value);
        }

        if(target instanceof SnowEnemy enemy) {
            enemy.setStunned(enemy.isStunned() || element == SnowElement.FIRE);
            health.hurt(enemy, element == SnowElement.WATER ? value * 2 : value);
            steps.add("explosion", enemy.tile());
        }
    }

    private void addComboEffect(SnowElement element, List<SnowFighter> targets) {
        List<SnowNinja> standingNinjas = board.getStandingNinjas();
        switch(element) {
            case SNOW -> standingNinjas.stream().filter(ninja -> !ninja.isShielded()).forEach(this::addShield);
            case WATER -> standingNinjas.stream().filter(ninja -> !ninja.isRaging()).forEach(this::addRage);
            case FIRE -> board.enemies().stream().filter(enemy -> targets.contains(enemy) && !enemy.isBurning()).forEach(this::addFlame);
        }
    }

    private void addShield(SnowNinja ninja) {
        ninja.setShielded(true);
        steps.add("shield", ninja);
    }

    private void addRage(SnowNinja ninja) {
        ninja.setRaging(true);
        steps.add("rage", ninja);
    }

    private void addFlame(SnowEnemy enemy) {
        enemy.setOnFire();
        steps.add("flame", enemy);
    }

    public void useReviveCards() {
        for(SnowNinja ninja : board.ninjas()) {
            if(isFightOver.getAsBoolean() || !ninja.usesReviveCard() || !ninja.isPlaying()) {
                continue;
            }

            ninja.player().useReviveCard();
            steps.add("revive_card", ninja);
            health.heal(ninja, ninja.maxHealth());
            steps.add("revive_card_end", ninja);
            steps.waitForAnimations();
        }
    }

    public void reviveNinjas() {
        Map<SnowFighter, List<SnowNinja>> helpersByNinja = board.ninjas().stream()
            .filter(ninja -> !ninja.isDown() && ninja.isPlaying() && ninja.target() instanceof SnowNinja)
            .filter(ninja -> ninja.card() == null && !ninja.usesReviveCard())
            .collect(Collectors.groupingBy(SnowNinja::target));

        helpersByNinja.forEach((fallen, helpers) -> {
            if(fallen.isDown()) {
                helpers.forEach(helper -> stamps.give(helper, SnowStamps.REVIVE));
                steps.waitForAnimations();
                health.heal((SnowNinja) fallen, 1);
            }

            helpers.forEach(helper -> steps.add("idle", helper));
        });
    }

    public void burnEnemies() {
        List<SnowEnemy> burningEnemies = board.enemies().stream().filter(SnowEnemy::isBurning).toList();
        for(SnowEnemy enemy : burningEnemies) {
            boolean burnsOut = enemy.burnsOut();
            health.hurt(enemy, FLAME_DAMAGE);
            if(burnsOut) {
                steps.add("lose_flame", enemy);
            }
        }
    }
}
