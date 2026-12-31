import { earnStamp } from "../../../../../shared/game/minigames/gameStamps.js";
import { DOWN, LEFT, RIGHT, UP } from "../../../../../shared/game/scenes/games/keys.js";
import { render } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { findNamedChild, random, releaseGroup } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { CLOCK_TIME, DEFAULT_SPEED, DIFFICULTY_TIME, FPS, FRUITS, HAZARD_WAVES, MAX_COMBO, NORMAL, SURVIVAL, TIME_LIMIT, PENGUIN_ORDERS, SPECIAL_ORDERS } from "./smoothiesmashData.js";
import { addClock, addPopup } from "./smoothiesmashEffects.js";
import { addFruit, slamGround } from "./smoothiesmashFruit.js";
import { getArt, haltClip, setMain, setSub, startMusic, playEffect } from "./smoothiesmashHelper.js";
import { createBackground, createHud, haltBackground, showHud, showKitchen, addCustomer, serveCustomer, setComboMeter, setDamageMeter, setScore, showCurrentCard, showFullCard, showRecipe } from "./smoothiesmashHud.js";
import { addPlayer } from "./smoothiesmashPlayer.js";
import { trackEarned } from "../../../../../shared/game/minigames/gameTracker.js";

const KEYS = { [LEFT]: "left", [UP]: "up", [RIGHT]: "right", [DOWN]: "down" };
const MINUTE = 60 * FPS;
const RECIPE_STAMPS = { 5: 450, 10: 454, 20: 458, 30: 462 };
const CUSTOMER_STAMPS = { rockhopper: 451, auntarctic: 452, herbert: 453 };
const COMBO_STAMPS = { 10: 455, 20: 459, 50: 463 };
const SURVIVAL_STAMPS = { 2: 456, 4: 460, 8: 464 };
const NO_DAMAGE_STAMPS = { 2: 457, 3: 461, 4: 465 };
const TITLES = { [NORMAL]: "Time's up. Great job!", [SURVIVAL]: "Awesome Skills!" };

export function createGame(scene) {
    const { root } = scene.movie;
    const gameplayHolder = root.createEmpty("gameplayHolder", 1);
    gameplayHolder.scaleX = 0.8;
    gameplayHolder.scaleY = 0.8;
    gameplayHolder.x = 76;
    gameplayHolder.y = 48;

    const game = {
        scene: scene,
        root: root,
        mode: null,
        paused: true,
        over: false,
        score: 0,
        depth: 0,
        cursor: 0,
        items: [],
        keys: { left: false, right: false, up: false, down: false },
        channels: {},
        warning: null,
        endScreen: null,
        gameplayHolder: gameplayHolder,
        foregroundHolder: root.createEmpty("foregroundHolder", 2)
    };
    for(const name of ["channel1", "channel2", "channel3", "channel4"]) {
        game.channels[name] = { name: null, sound: null, idle: 0 };
    }

    game.background = createBackground(game, gameplayHolder);
    game.fruitHolder = gameplayHolder.createEmpty("fruitHolder", ++game.depth);
    game.powerHolder = gameplayHolder.createEmpty("powerHolder", ++game.depth);
    game.hud = createHud(game, root.createEmpty("hudHolder", 3));
    getHudChild(game, 1, "closeBtn").onRelease = () => finishGame(game);
    setMain(game.hud, "title");
    showTitle(game, "intro");
    startMusic(game, "splashMusic");
    root.onEnterFrame = () => updateGame(game);

    return game;
}

function getHudChild(game, levels, name) {
    return findNamedChild(getArt(game.hud.clip, levels), name);
}

function showTitle(game, page) {
    const isIntro = page === "intro";
    setSub(game.hud, page);

    const buttons = {
        normal_btn: () => openMode(game, isIntro, NORMAL),
        survival_btn: () => openMode(game, isIntro, SURVIVAL),
        instructions_btn: () => showTitle(game, NORMAL),
        play_btn: () => startGame(game, page)
    };
    for(const [name, action] of Object.entries(buttons)) {
        const button = getHudChild(game, 2, name);
        if(button != null) {
            button.onRelease = action;
        }
    }
}

function openMode(game, isIntro, mode) {
    if(isIntro) {
        startGame(game, mode);
        return;
    }

    showTitle(game, mode);
}

function startGame(game, mode) {
    Object.assign(game, {
        mode: mode,
        paused: false,
        score: 0,
        speedOffset: 0,
        stompable: 0,
        bounced: false,
        bounceType: "fruit",
        ingredient: 0,
        combo: 0,
        recipesDone: 0,
        health: 100,
        timePlayed: 0,
        timeSinceHit: 0,
        timeLimit: TIME_LIMIT,
        clockTime: CLOCK_TIME,
        scoreTime: FPS,
        difficultyTime: DIFFICULTY_TIME,
        dropTime: 0,
        nextDrop: 0,
        randomDrops: random(3) + 1,
        hazardWave: 0,
        wantedOnScreen: false
    });
    game.lastRandomDrops = game.randomDrops;
    setSpeed(game, DEFAULT_SPEED);
    startMusic(game, "mainMusic");
    showKitchen(game);
    showHud(game);
    game.player = addPlayer(game, slamGround);
    if(mode === NORMAL) {
        startFirstOrder(game);
    }

    render(game.scene);
    releaseGroup(game.scene.movie, "title");
}

export function pressKey(game, code, isDown) {
    if(isDown) {
        closeWarning(game);
    }

    const key = KEYS[code];
    if(key != null && !game.paused) {
        game.keys[key] = isDown;
    }
}

export function clickStage(game) {
    if(game.endScreen != null) {
        finishGame(game);
        return;
    }

    if(game.paused || game.scene.movie.hover === getHudChild(game, 1, "closeBtn")) {
        return;
    }

    if(game.warning != null) {
        closeWarning(game);
        return;
    }

    game.warning = game.root.attach("WarningMC", "warning", 10);
}

function closeWarning(game) {
    game.warning?.remove();
    game.warning = null;
}

function dropRecipeFruit(game) {
    if(game.randomDrops > 0) {
        game.randomDrops--;
        dropNextFruit(game);
        return;
    }

    game.randomDrops = game.lastRandomDrops === 1 ? random(2) + 2 : random(3) + 1;
    game.lastRandomDrops = game.randomDrops;

    const fruits = game.nextDrop >= game.recipe.length ? game.nextRecipe : game.recipe;
    addFruit(game, fruits[random(fruits.length)]);
}

function dropNextFruit(game) {
    const { recipe, nextRecipe } = game;
    const isNext = game.nextDrop >= recipe.length;
    const position = isNext ? game.nextDrop - recipe.length : game.nextDrop;
    addFruit(game, (isNext ? nextRecipe : recipe)[position]);

    game.nextDrop++;
    if(game.nextDrop >= recipe.length + nextRecipe.length) {
        game.nextDrop = recipe.length + 1;
    }

    const wanted = recipe[game.ingredient];
    if(!game.wantedOnScreen && wanted !== recipe[position]) {
        game.nextDrop = recipe.lastIndexOf(wanted);
    }
}

function dropNormal(game) {
    dropRecipeFruit(game);
    if(game.clockTime < 1 && game.timeLimit - game.timePlayed < TIME_LIMIT) {
        game.clockTime = CLOCK_TIME;
        addClock(game);
    }
}

function dropSurvival(game) {
    if(game.randomDrops > 0) {
        game.randomDrops--;
        addFruit(game, FRUITS[random(FRUITS.length)]);
        return;
    }

    startHazardWave(game);

    const roll = random(4);
    if(roll === 1) {
        return;
    }

    const hazard = pickHazard(game);
    if(roll === 2 && game.timePlayed > 30 * FPS) {
        addFruit(game, hazard, 300, -(15 + random(20)));
        return;
    }

    addFruit(game, hazard);
}

function startHazardWave(game) {
    if(game.hazardWave > 0) {
        game.hazardWave--;
        return;
    }

    const { extraHazards, maxFruits } = HAZARD_WAVES.find(({ afterSeconds }) => game.timePlayed > afterSeconds * FPS);
    game.hazardWave = extraHazards;
    game.randomDrops = random(maxFruits) + 1;
}

function pickHazard(game) {
    const roll = random(8);
    const isBomb = roll >= 1 && roll <= 4 && game.timePlayed > roll * 60 * FPS;

    return isBomb ? "bomb" : "anvil";
}

function dropItems(game) {
    if(game.dropTime > 0) {
        game.dropTime--;
        return;
    }

    game.dropTime = game.dropDelay;

    const drop = game.mode === NORMAL ? dropNormal : dropSurvival;
    drop(game);
}

function markFruits(game) {
    const wanted = game.mode === NORMAL ? game.recipe[game.ingredient] : null;
    const fruits = game.items.filter((item) => item.isFruit);
    for(const fruit of fruits) {
        fruit.clip.glow = fruit.main === wanted && fruit.sub === "still";
    }

    game.wantedOnScreen = fruits.some((fruit) => fruit.clip.glow);
    game.stompable = fruits.filter((fruit) => fruit.onGround && fruit.sub === "still").length;
}

function updateItems(game) {
    for(game.cursor = 0; game.cursor < game.items.length; game.cursor++) {
        const item = game.items[game.cursor];
        item.update(game, item);
    }

    game.items = game.items.filter((item) => !item.dead);
}

function updateGame(game) {
    if(game.paused) {
        return;
    }

    dropItems(game);
    markFruits(game);
    updateItems(game);
    game.timePlayed++;

    const isDone = game.mode === NORMAL ? game.timePlayed > game.timeLimit : updateSurvival(game);
    for(const channel of Object.values(game.channels)) {
        channel.idle++;
    }

    if(game.combo >= MAX_COMBO && game.clockTime > 0) {
        game.clockTime--;
    }

    if(isDone) {
        showEnd(game);
    }
}

function updateSurvival(game) {
    game.timeSinceHit++;
    earnStamp(SURVIVAL_STAMPS[game.timePlayed / MINUTE]);
    earnStamp(NO_DAMAGE_STAMPS[game.timeSinceHit / MINUTE]);
    game.scoreTime--;
    if(game.scoreTime <= 0) {
        game.scoreTime = FPS;
        addScore(game, "survival", 10);
    }

    game.difficultyTime--;
    if(game.difficultyTime < 0) {
        game.difficultyTime = DIFFICULTY_TIME;
        speedUp(game, 0.08);
    }

    return game.health <= 0;
}

function showEnd(game) {
    game.paused = true;
    game.endScreen = game.root?.attach("EndScreenMC", "endScreen", 11);
    findNamedChild(game.endScreen, "title_txt")?.setText(TITLES[game.mode]);
    findNamedChild(game.endScreen, "score_value_txt")?.setText(game.score);
    haltBackground(game);
    for(const item of game.items) {
        if(item.halts) {
            haltClip(item.clip);
        }
    }
}

function finishGame(game) {
    if(game.over) {
        return;
    }

    game.over = true;
    game.paused = true;
    game.scene.endGame(game.score);
}

function setSpeed(game, speed) {
    const maxSpeed = game.mode === NORMAL ? 4.5 : 8;
    const value = Math.max(1, Math.min(maxSpeed, speed));
    game.dropDelay = 60 / value;
    game.treadmillSpeed = -3 * value;
}

function speedUp(game, amount) {
    game.speedOffset += amount;
    setSpeed(game, DEFAULT_SPEED + game.speedOffset);
}

function addScore(game, type, points) {
    game.score += points;
    trackEarned(type, points);
    setScore(game);
}

export function changeHealth(game, amount) {
    game.health += amount;
    setDamageMeter(game);
}

export function hurtPlayer(game) {
    game.timeSinceHit = 0;
    changeHealth(game, -20);
}

export function addCombo(game, fruit) {
    game.combo++;
    earnStamp(COMBO_STAMPS[game.combo]);
    setComboMeter(game);

    const level = Math.min(game.combo, MAX_COMBO);
    addScore(game, "fruit", level * 10);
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
    const special = SPECIAL_ORDERS[random(50)];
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
    game.order = order;
    game.nextOrder = pickOrder(order);
    game.recipe = order.fruits;
    game.nextRecipe = game.nextOrder.fruits;
    game.ingredient = 0;
    showRecipe(game);
    addCustomer(game, order.customer);
    game.cursor = game.nextRecipe.length;
}

function startFirstOrder(game) {
    startOrder(game, pickOrder(PENGUIN_ORDERS[0]));
}

export function fillRecipe(game) {
    showFullCard(game);
    game.ingredient++;
    if(game.ingredient < game.recipe.length) {
        showCurrentCard(game);
        return;
    }

    game.recipesDone++;
    earnStamp(RECIPE_STAMPS[game.recipesDone]);
    earnStamp(CUSTOMER_STAMPS[game.order.customer]);
    serveCustomer(game);
    if(game.nextDrop > game.recipe.length) {
        game.nextDrop -= game.recipe.length;
    }

    startOrder(game, game.nextOrder);
}
