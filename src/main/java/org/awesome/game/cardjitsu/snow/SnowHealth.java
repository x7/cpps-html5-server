package org.awesome.game.cardjitsu.snow;

import org.awesome.game.cardjitsu.Card;

import java.util.HashMap;
import java.util.Map;

public class SnowHealth {
    private final SnowBoard board;
    private final SnowSteps steps;

    public SnowHealth(SnowBoard board, SnowSteps steps) {
        this.board = board;
        this.steps = steps;
    }

    public void gainStamina(SnowPlayer player) {
        if(!player.hasCards()) {
            steps.addFor(player, "no_cards", Map.of());
            return;
        }

        Card card = player.gainStamina() ? player.takeCard() : null;
        Map<String, Object> details = new HashMap<>();
        details.put("stamina", player.stamina());
        details.put("cycle", player.stamina() == 0 && player.holdsMaxCards());
        details.put("card", card == null ? null : Map.of("id", card.id(), "element", card.element(), "value", card.value()));
        steps.addFor(player, "stamina", details);
    }

    public void hurt(SnowNinja ninja, int damage) {
        if(ninja.isShielded()) {
            ninja.setShielded(false);
            steps.add("lose_shield", ninja);
            return;
        }

        if(ninja.isDown()) {
            return;
        }

        lowerHealth(ninja, damage, false);
        if(ninja.isDown()) {
            knockOut(ninja);
        }

        gainStamina(ninja.player());
    }

    private void knockOut(SnowNinja ninja) {
        ninja.setTarget(null);
        ninja.setRaging(false);
        ninja.player().setKnockedOut();
        for(SnowNinja other : board.ninjas()) {
            if(other.target() == ninja) {
                other.setTarget(null);
            }
        }
    }

    public void hurt(SnowEnemy enemy, int damage) {
        if(enemy.isDown()) {
            return;
        }

        lowerHealth(enemy, damage, enemy.isStunned());
        if(enemy.isDown()) {
            board.enemies().remove(enemy);
        }
    }

    private void lowerHealth(SnowFighter fighter, int damage, boolean stunned) {
        int oldHealth = fighter.health();
        fighter.setHealth(oldHealth - damage);
        steps.add("hurt", Map.of("id", fighter.id(), "health", fighter.health(), "amount", oldHealth - fighter.health(), "stunned", stunned));
    }

    public void heal(SnowNinja ninja, int amount) {
        int oldHealth = ninja.health();
        ninja.setHealth(oldHealth + amount);
        steps.add("heal", Map.of("id", ninja.id(), "health", ninja.health(), "amount", ninja.health() - oldHealth));
    }

    public void leave(SnowNinja ninja) {
        ninja.setShielded(false);
        if(ninja.isDown()) {
            return;
        }

        ninja.setHealth(0);
        knockOut(ninja);
        steps.add("hurt", Map.of("id", ninja.id(), "health", 0, "amount", 0, "stunned", false));
    }
}
