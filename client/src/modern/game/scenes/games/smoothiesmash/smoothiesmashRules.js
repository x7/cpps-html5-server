import { random } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { CLOCK_TIME, DEFAULT_SPEED, HIT_DAMAGE, MAX_COMBO, MAX_SPEED, NORMAL, PENGUIN_ORDERS, SPECIAL_ORDER_CHANCE, SPECIAL_ORDERS } from "./smoothiesmashData.js";
import { addCustomer, serveCustomer, setComboMeter, setDamageMeter, setScore, showCurrentCard, showFullCard, showRecipe } from "./smoothiesmashHud.js";
import { playEffect } from "./smoothiesmashHelper.js";
import { addPopup } from "./smoothiesmashEffects.js";

export function setSpeed(game, speed) {
    const value = Math.max(1, Math.min(MAX_SPEED[game.mode], speed));
    game.dropDelay = 60 / value;
    game.treadmillSpeed = -3 * value;
}

export function speedUp(game, amount) {
    game.speedOffset += amount;
    setSpeed(game, DEFAULT_SPEED + game.speedOffset);
}

export function addScore(game, points) {
    game.score += points;
    setScore(game);
}

export function changeHealth(game, amount) {
    game.health += amount;
    setDamageMeter(game);
}

export function hurtPlayer(game) {
    changeHealth(game, -HIT_DAMAGE);
}

export function addCombo(game, fruit) {
    game.combo++;
    setComboMeter(game);

    const level = Math.min(game.combo, MAX_COMBO);
    addScore(game, level * 10);
    addPopup(game, fruit, `${level}x`);
    playEffect(game, "channel4", `com${level}`);
    speedUp(game, 0.05);
}

export function loseCombo(game) {
    if(game.mode !== NORMAL) {
        return;
    }

    game.combo = 0;
    game.speedOffset = 0;
    game.clockTime = CLOCK_TIME;
    setComboMeter(game);
    setSpeed(game, DEFAULT_SPEED);
}

function pickOrder(current) {
    const special = SPECIAL_ORDERS[random(SPECIAL_ORDER_CHANCE)];
    if(special != null && special !== current) {
        return special;
    }

    let next = PENGUIN_ORDERS[random(PENGUIN_ORDERS.length)];
    while(next === current && !next.canRepeat) {
        next = PENGUIN_ORDERS[random(PENGUIN_ORDERS.length)];
    }

    return next;
}

function startOrder(game, order) {
    game.nextOrder = pickOrder(order);
    game.recipe = order.fruits;
    game.nextRecipe = game.nextOrder.fruits;
    game.ingredient = 0;
    showRecipe(game);
    addCustomer(game, order.customer);
    game.cursor = game.nextRecipe.length;
}

export function startFirstOrder(game) {
    startOrder(game, pickOrder(PENGUIN_ORDERS[0]));
}

export function fillRecipe(game) {
    showFullCard(game);
    game.ingredient++;
    if(game.ingredient < game.recipe.length) {
        showCurrentCard(game);
        return;
    }

    // TODO: recipe, combo and survival stamps, once games save their stamps
    serveCustomer(game);
    if(game.nextDrop > game.recipe.length) {
        game.nextDrop -= game.recipe.length;
    }

    startOrder(game, game.nextOrder);
}
