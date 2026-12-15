import { attachMovie, createEmptyMovieClip, findNamedChild, random, releaseGroup, removeMovieClip, setText, setX, setXScale, setY, setYScale } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { render } from "../../../../../shared/game/scenes/games/movie/movieSceneHelper.js";
import { CLOCK_TIME, DEFAULT_SPEED, DIFFICULTY_TIME, FPS, FRUITS, HAZARD_WAVES, MAX_COMBO, MAX_HEALTH, NORMAL, SURVIVAL, TIME_LIMIT } from "./smoothiesmashData.js";
import { getArt, haltClip, playMusic, setMain, setSub } from "./smoothiesmashHelper.js";
import { createBackground, createHud, haltBackground, showHud, showKitchen } from "./smoothiesmashHud.js";
import { addScore, setSpeed, speedUp, startFirstRecipe } from "./smoothiesmashRules.js";
import { addClock } from "./smoothiesmashEffects.js";
import { addFruit, slamGround } from "./smoothiesmashFruit.js";
import { addPlayer } from "./smoothiesmashPlayer.js";

const KEYS = { 37: "left", 38: "up", 39: "right", 40: "down" };
const TITLES = { [NORMAL]: "Time's up. Great job!", [SURVIVAL]: "Awesome Skills!" };
const WARNING_DEPTH = 10;

export function createGame(scene) {
    const { root } = scene.movie;
    const gameplayHolder = createEmptyMovieClip(root, "gameplayHolder", 1);
    setXScale(gameplayHolder, 80);
    setYScale(gameplayHolder, 80);
    setX(gameplayHolder, 76);
    setY(gameplayHolder, 48);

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
        music: null,
        warning: null,
        endScreen: null,
        gameplayHolder: gameplayHolder,
        foregroundHolder: createEmptyMovieClip(root, "foregroundHolder", 2)
    };
    for(const name of ["channel1", "channel2", "channel3", "channel4"]) {
        game.channels[name] = { name: null, sound: null, idle: 0 };
    }

    game.background = createBackground(game, gameplayHolder);
    game.fruitHolder = createEmptyMovieClip(gameplayHolder, "fruitHolder", ++game.depth);
    game.powerHolder = createEmptyMovieClip(gameplayHolder, "powerHolder", ++game.depth);
    game.hud = createHud(game, createEmptyMovieClip(root, "hudHolder", 3));
    getHudChild(game, 1, "closeBtn").onRelease = () => finishGame(game);
    setMain(game.hud, "title");
    showTitle(game, "intro");
    playMusic(game, "splashMusic");
    root.onEnterFrame = () => updateGame(game);

    return game;
}

function getHudChild(game, levels, name) {
    return findNamedChild(getArt(game.hud.clip, levels), name);
}

// title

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
        health: MAX_HEALTH,
        timePlayed: 0,
        timeLimit: TIME_LIMIT,
        clockTime: CLOCK_TIME,
        scoreTime: FPS,
        difficultyTime: DIFFICULTY_TIME,
        dropTime: 0,
        dropIdx: 0,
        randomDrops: random(3) + 1,
        hazardWave: 0,
        wantedOnScreen: false
    });
    game.lastRandomDrops = game.randomDrops;
    setSpeed(game, DEFAULT_SPEED);
    playMusic(game, "mainMusic");
    showKitchen(game);
    showHud(game);
    game.player = addPlayer(game, slamGround);
    if(mode === NORMAL) {
        startFirstRecipe(game);
    }

    render(game.scene);
    releaseGroup(game.scene.movie, "title");
}

// input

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

    game.warning = attachMovie(game.root, "WarningMC", "warning", WARNING_DEPTH);
}

function closeWarning(game) {
    removeMovieClip(game.warning);
    game.warning = null;
}

// drops

function dropRecipeFruit(game) {
    if(game.randomDrops > 0) {
        game.randomDrops--;
        dropNextFruit(game);
        return;
    }

    game.randomDrops = game.lastRandomDrops === 1 ? random(2) + 2 : random(3) + 1;
    game.lastRandomDrops = game.randomDrops;

    const fruits = game.dropIdx >= game.recipe.length ? game.nextRecipe : game.recipe;
    addFruit(game, fruits[random(fruits.length)]);
}

function dropNextFruit(game) {
    const { recipe, nextRecipe } = game;
    const isNext = game.dropIdx >= recipe.length;
    const idx = isNext ? game.dropIdx - recipe.length : game.dropIdx;
    addFruit(game, (isNext ? nextRecipe : recipe)[idx]);

    game.dropIdx++;
    if(game.dropIdx >= recipe.length + nextRecipe.length) {
        game.dropIdx = recipe.length + 1;
    }

    const wanted = recipe[game.ingredient];
    if(!game.wantedOnScreen && wanted !== recipe[idx]) {
        game.dropIdx = recipe.lastIndexOf(wanted);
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

    const [, wave, drops] = HAZARD_WAVES.find(([seconds]) => game.timePlayed > seconds * FPS);
    game.hazardWave = wave;
    game.randomDrops = random(drops) + 1;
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

// frames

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
    game.scoreTime--;
    if(game.scoreTime <= 0) {
        game.scoreTime = FPS;
        addScore(game, 10);
    }

    game.difficultyTime--;
    if(game.difficultyTime < 0) {
        game.difficultyTime = DIFFICULTY_TIME;
        speedUp(game, 0.08);
    }

    return game.health <= 0;
}

// end

function showEnd(game) {
    game.paused = true;
    game.endScreen = attachMovie(game.root, "EndScreenMC", "endScreen", WARNING_DEPTH + 1);
    setText(findNamedChild(game.endScreen, "title_txt"), TITLES[game.mode]);
    setText(findNamedChild(game.endScreen, "score_value_txt"), game.score);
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
