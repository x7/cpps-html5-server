import symbols from "../../../gamedata/games/pizzatron/symbols.json";
import { playSound, startMovie, stopSound, playMusicClips } from "../movie/movieGameHelper.js";
import { getLocaleText, resolvePath } from "../movie/moviePlayer.js";
import { CANDY_ORDERS, checkEnd, findCovered, loadPizzas, makeOrder, placePizza, removePizza, updateOrderMarks } from "./pizzatronOrders.js";
import { CANDY_BINS, DROP_FIRST, DROP_LAST, moveDrops, overflowSauce, pickIngredient, updateBase, updateStrength, useIngredient } from "./pizzatronToppings.js";
import { recordEvent, recordStep } from "../../../minigames/gameRecorder.js";
import { earnStamp } from "../../../minigames/gameStamps.js";
import { createSeededRandom, pickSeed } from "../../../minigames/seededRandom.js";

export const PIZZA_DEPTH = 1;

const INGREDIENTS = ["normalsauce", "hotsauce", "cheese", "topping1", "topping2", "topping3", "topping4"];

const STATUS_TEXTS = ["status_made", "status_left", "status_mistakes", "score_coins"];

const RESULT_LABELS = {
    score_label: "score_score",
    perfectscore_label: "score_perfectscore",
    sold_label: "score_sold",
    sales_label: "score_sales",
    tips_label: "score_tips",
    total_label: "score_total",
    coins1_label: "score_coins",
    coins2_label: "score_coins",
    coins3_label: "score_coins",
    ui_done: "ui_done"
};

const RESULT_VALUES = {
    pizzasmadeText: "pizzasmade",
    scoreText: "score",
    tipsText: "tips",
    earningsText: "coins"
};

export function createGame(scene, parent) {
    return startMovie(scene, parent, {
        frames: createFrameScripts(scene),
        buttons: createButtonActions(scene),
        ops: createOps(scene),
        playSound: (name) => {
            playSound(scene, name);
        }
    }, { names: symbols });
}

export function vars(scene) {
    return scene.movie.root.vars;
}

export function named(scene, path) {
    return scene.movie.root.child(path);
}

export function pick(game, choice) {
    return game.candyMODE ? choice.candy : choice.normal;
}

function createFrameScripts(scene) {
    const scripts = {
        "root:1": (clip) => {
            clip.stop();
            clip.gotoAndPlay(2);
        },
        "root:2": (clip) => titleFrame(clip),
        "root:3": (clip) => gameFrame(scene, clip)
    };

    for(const frame of [4, 5, 6, 7]) {
        scripts[`root:${frame}`] = (clip) => resultsFrame(clip);
    }

    return scripts;
}

function titleFrame(clip) {
    clip.stop();
    const title = clip.child("title_mc");
    title.child("titlescreen_mc.titleImage").load("title");
    title.child("ui_play").setText(getLocaleText("ui_play"));
    title.child("ui_instructions").setText(getLocaleText("title_instructions"));

    const handle = title.child("titlescreen_mc.switch_mc.switch_handle");
    handle.onRelease = () => toggleCandy(clip, title);
    clip.vars.candyMODE = false;
}

function toggleCandy(clip, title) {
    const game = clip.vars;
    game.candyMODE = !game.candyMODE;
    title.child("titlescreen_mc.switch_mc").gotoAndStop(game.candyMODE ? 2 : 1);
}

function gameFrame(scene, clip) {
    clip.stop();
    for(const id of STATUS_TEXTS) {
        clip.child(id).setText(getLocaleText(id));
    }

    const game = clip.vars;
    Object.assign(game, structuredClone(scene.ui.startState));
    const seed = pickSeed();
    recordEvent("start", game.candyMODE ? 1 : 0, seed);
    game.random = createSeededRandom(seed);
    game.thrown = new Set();
    game.drops = {};
    for(let number = DROP_FIRST; number <= DROP_LAST; number++) {
        game.drops[number] = { x: 0, y: 20, rotate: false };
    }

    game.handX = [];
    game.handY = [];

    const hand = clip.attach("hand", "hand", 1000);
    hand.x = scene.movie.mouse.x;
    hand.y = scene.movie.mouse.y;
    placePizza(scene);

    if(game.candyMODE) {
        earnStamp(scene.ui.stamps.candy);
        for(const [name, frame] of Object.entries(CANDY_BINS)) {
            clip.child(name).gotoAndStop(frame);
        }

        clip.child("orderscreen").gotoAndStop(CANDY_ORDERS + 1);
    }

    clip.onEnterFrame = () => gameLoop(scene);
}

function resultsFrame(clip) {
    clip.stop();
    const game = clip.vars;
    for(const [name, id] of Object.entries(RESULT_LABELS)) {
        clip.child(name)?.setText(getLocaleText(id));
    }

    for(const [name, field] of Object.entries(RESULT_VALUES)) {
        clip.child(name).setText(game[field]);
    }

    game.gameMODE = "gameover";
    clip.child("pizza")?.remove();
    clip.child("hand")?.gotoAndStop("none");
    for(let number = DROP_FIRST; number <= DROP_LAST; number++) {
        clip.child(`droppedtopping${number}`)?.remove();
    }
}

const MODES = {
    makeorder: makeOrder,
    loadpizzas: loadPizzas,
    removepizza: removePizza,
    placepizza: placePizza
};

function gameLoop(scene) {
    const game = vars(scene);
    if(!game.gameplay) {
        return;
    }

    const mouse = scene.movie.mouse;
    const hand = named(scene, "hand");
    hand.x = mouse.x;
    hand.y = mouse.y;

    game.covered = findCovered(scene, game);
    recordStep(game.covered.sauce * 1 + game.covered.hotsauce * 2);
    MODES[game.gameMODE](scene);
    useIngredient(scene, game.ingredient);
    game.coins = game.score + game.tips;

    const pizza = named(scene, "pizza");
    updateSpeed(scene, game, pizza);
    updateOrderMarks(scene, game);
    updateBase(game, pizza);
    updateStrength(game, mouse);
    moveDrops(scene, game);
    checkEnd(scene, game);
}

function updateSpeed(scene, game, pizza) {
    if(game.splatN > -111) {
        game.pizzaspeed += 1;
        overflowSauce(game, pizza?.child("overflow"));

        return;
    }

    const row = scene.ui.speeds.find((speed) => game.handicap <= speed.max);
    if(row != null) {
        game.pizzaspeed = game.candyMODE ? row.candy : row.normal;
    }
}

function createButtonActions(scene) {
    const actions = {
        play: {
            release: (button) => button.parent.parent.gotoAndStop("rush")
        },
        instructions: {
            release: (button) => button.parent.gotoAndStop("intructions")
        },
        playFromInstructions: {
            release: (button) => button.parent.parent.parent.gotoAndStop("rush")
        },
        quit: {
            release: () => quitGame(scene)
        },
        collectCoins: {
            release: () => getCoins(scene)
        }
    };

    for(const name of INGREDIENTS) {
        actions[name] = {
            press: (button) => pickIngredient(button.parent.parent, name)
        };
    }

    return actions;
}

function quitGame(scene) {
    const game = vars(scene);
    game.quit = true;
    game.gameplay = false;
    getCoins(scene);
}

function getCoins(scene) {
    scene.sendGameOver((vars(scene).coins ?? 0) * 10);
}

function createOps(scene) {
    return {
        setVar: (clip, path, name, value) => {
            resolvePath(clip, path).vars[name] = value;
        },
        sound: (clip, name) => {
            playSound(scene, name);
        },
        addSound: (clip, path, name, loops) => {
            stopSound(scene.loopSound);
            scene.loopSound = playSound(scene, name, { loops: loops });
        },
        stopLoopSound: () => {
            stopSound(scene.loopSound);
            scene.loopSound = null;
        },
        dropRemove: (clip, limit) => {
            clip.stop();
            clip.onEnterFrame = () => {
                if(clip.y >= limit) {
                    clip.remove();
                }
            };
        },
        conveyor: (clip, guarded) => moveConveyor(clip, guarded)
    };
}

function moveConveyor(clip, guarded) {
    const owner = clip.parent.vars;
    if(guarded && !owner.gameplay) {
        return;
    }

    const step = owner.pizzaspeed + owner.speedboost;
    for(let i = 0; i < 10; i++) {
        const belt = clip.child(`conv${i}`);
        if(belt.x > 500) {
            belt.x -= 1000;
        }

        belt.x += step;
    }
}

export function startMusic(scene) {
    const { clips, volume } = scene.ui.music;
    playMusicClips(scene, clips, volume, () => Math.floor(Math.random() * clips.length));
}
