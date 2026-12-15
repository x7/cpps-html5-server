import { random } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { CLOCK_TIME, DEFAULT_SPEED, HIT_DAMAGE, MAX_COMBO, MAX_SPEED, NORMAL, RECIPES, SPECIAL_ROLLS } from "./smoothiesmashData.js";
import { addCustomer, serveCustomer, setComboMeter, setDamageMeter, setScore, showCurrentCard, showFullCard, showRecipe } from "./smoothiesmashHud.js";
import { playEffect } from "./smoothiesmashHelper.js";
import { addPopup } from "./smoothiesmashEffects.js";

// speed

export function setSpeed(game, speed) {
    const value = Math.max(1, Math.min(MAX_SPEED[game.mode], speed));
    game.dropDelay = 60 / value;
    game.treadmillSpeed = -3 * value;
}

export function speedUp(game, amount) {
    game.speedOffset += amount;
    setSpeed(game, DEFAULT_SPEED + game.speedOffset);
}

// score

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

// recipes

function pickRecipe(current) {
    const special = SPECIAL_ROLLS[random(50)];
    if(special != null && special !== current) {
        return special;
    }

    let next = random(5) + 1;
    while(next === current) {
        next = random(5) + 1;
    }

    return next === 5 ? 8 : next;
}

export function startRecipe(game, recipe) {
    const next = pickRecipe(recipe);
    game.recipe = RECIPES[recipe];
    game.nextRecipe = RECIPES[next];
    game.nextRecipeId = next;
    game.ingredient = 0;
    showRecipe(game);
    addCustomer(game, recipe);
    game.cursor = game.nextRecipe.length;
}

export function startFirstRecipe(game) {
    startRecipe(game, pickRecipe(1));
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
    if(game.dropIdx > game.recipe.length) {
        game.dropIdx -= game.recipe.length;
    }

    startRecipe(game, game.nextRecipeId);
}
