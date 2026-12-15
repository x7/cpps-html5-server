import { random } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { FRUIT_HEAL, FRUIT_SOUNDS, GROUND_Y, NORMAL } from "./smoothiesmashData.js";
import { addItem, destroyItem, getArt, getDistance, isFinished, playEffect, setMain, setSub, syncItem } from "./smoothiesmashHelper.js";
import { addCombo, changeHealth, fillRecipe, hurtPlayer, loseCombo } from "./smoothiesmashRules.js";
import { bumpTreadmill } from "./smoothiesmashHud.js";
import { splash } from "./smoothiesmashEffects.js";
import { bouncePlayer, knockPlayer } from "./smoothiesmashPlayer.js";

const HIT_RANGE = 65;
const NEXT_SUB = { splat: "puddle", juice: "hide", knock: "hide" };

function isHazard(fruit) {
    return fruit.main === "anvil" || fruit.main === "bomb";
}

export function addFruit(game, main, y = 480, motionY = 0) {
    const fruit = addItem(game, game.fruitHolder, "FruitMC", { main: main, x: 900, y: y, motionY: motionY, isFruit: true, onGround: false, update: updateFruit });
    setMain(fruit, main);
    changeSub(fruit, "still");
}

function changeSub(fruit, sub) {
    fruit.sub = sub;
    fruit.subChanged = true;
}

// hits

function hitHazard(game, fruit) {
    changeSub(fruit, "knock");
    game.bounced = true;
    game.bounceType = fruit.main;
    playEffect(game, "channel3", fruit.main);
    hurtPlayer(game);
    if(fruit.main === "bomb") {
        shockwave(game);
    }
}

function squish(game, fruit) {
    splash(game, fruit, () => -random(20) - game.player.motionY - 2);

    if(game.mode === NORMAL && fruit.main === game.recipe[game.ingredient]) {
        fillRecipe(game);
        changeSub(fruit, "juice");
        addCombo(game, fruit);
    }

    if(fruit.sub === "still") {
        playEffect(game, "channel3", FRUIT_SOUNDS[fruit.main]);
        changeSub(fruit, "splat");
        loseCombo(game);
    }

    game.bounced = true;
    game.bounceType = "fruit";
    changeHealth(game, FRUIT_HEAL);
}

function forEachFruit(game, action) {
    for(game.cursor = 0; game.cursor < game.items.length; game.cursor++) {
        const item = game.items[game.cursor];
        if(item.isFruit) {
            action(item);
        }
    }
}

function landOnFruit(game, fruit) {
    const { player } = game;
    if(fruit.sub !== "still" || !fruit.onGround || getDistance(fruit, player.x, player.y) >= HIT_RANGE) {
        return;
    }

    const hit = isHazard(fruit) ? hitHazard : squish;
    hit(game, fruit);
}

function tossFruit(fruit) {
    if(fruit.y > GROUND_Y - 10 && fruit.sub === "still") {
        fruit.onGround = false;
        fruit.motionY = -20 - random(20);
    }
}

function burstFruit(game, fruit) {
    splash(game, fruit, () => random(20) - random(20));
    destroyItem(fruit);
}

export function slamGround(game) {
    game.bounced = false;
    if(game.stompable > 0) {
        forEachFruit(game, (fruit) => landOnFruit(game, fruit));
    }

    if(game.bounced) {
        bouncePlayer(game);
        return;
    }

    knockPlayer(game);
    loseCombo(game);
    bumpTreadmill(game);
    forEachFruit(game, (fruit) => {
        tossFruit(fruit);
        if(fruit.sub === "puddle" || fruit.sub === "splat") {
            burstFruit(game, fruit);
        }
    });
}

function shockwave(game) {
    forEachFruit(game, (fruit) => {
        if(fruit.main === "anvil") {
            tossFruit(fruit);
            return;
        }

        if(fruit.main === "bomb") {
            changeSub(fruit, "knock");
            fruit.motionY = 0;
            return;
        }

        if(fruit.sub === "still" || fruit.sub === "puddle" || fruit.sub === "splat") {
            burstFruit(game, fruit);
        }
    });
}

// updates

function touchPlayer(game, fruit) {
    const { player } = game;
    if(fruit.sub !== "still" || fruit.onGround || player.main === "fall" || getDistance(fruit, player.x, player.y) >= HIT_RANGE) {
        return;
    }

    if(isHazard(fruit)) {
        fruit.motionY = 0;
        hitHazard(game, fruit);
        bouncePlayer(game);
        return;
    }

    if(player.y >= fruit.y || player.motionY <= 0) {
        return;
    }

    fruit.motionY = player.motionY;
    if(fruit.y > GROUND_Y) {
        landFruit(fruit);
    }
}

function landFruit(fruit) {
    fruit.onGround = true;
    fruit.y = GROUND_Y;
    fruit.motionY = 0;
}

function fallFruit(fruit) {
    if(fruit.onGround) {
        return;
    }

    fruit.motionY += isHazard(fruit) ? 1.5 : 1;
    if(fruit.main === "bomb" && fruit.sub !== "still") {
        fruit.motionY = 0;
    }

    fruit.motionY *= 0.98;
}

function bounceFruit(fruit) {
    if(fruit.onGround || fruit.y <= GROUND_Y) {
        return;
    }

    fruit.scaleX = 1.2;
    fruit.scaleY = 0.8;
    if(fruit.motionY <= 2) {
        landFruit(fruit);
        return;
    }

    fruit.motionY *= isHazard(fruit) ? -1.5 : -1;
}

function updateFruit(game, fruit) {
    touchPlayer(game, fruit);
    fallFruit(fruit);
    fruit.x += game.treadmillSpeed;
    fruit.y += fruit.motionY;
    bounceFruit(fruit);
    if(fruit.x < -176) {
        destroyItem(fruit);
        return;
    }

    fruit.scaleX = Math.max(1, fruit.scaleX - 0.05);
    fruit.scaleY = Math.min(1, fruit.scaleY + 0.05);
    syncItem(fruit);
    if(fruit.subChanged) {
        setSub(fruit, fruit.sub);
        fruit.subChanged = false;
    }

    const next = NEXT_SUB[fruit.sub];
    if(next != null && isFinished(getArt(fruit.clip, 3))) {
        changeSub(fruit, next);
    }
}
