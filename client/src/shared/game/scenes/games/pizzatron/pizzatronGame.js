import { uiData } from "./pizzatronData.js";
import { groupKey, playSound, stopSound } from "./pizzatronHelper.js";
import {
    attachMovie,
    createMovie,
    createMovieView,
    destroyMasks,
    getChild,
    getLocaleText,
    getRotation,
    getX,
    getY,
    gotoAndPlay,
    gotoAndStop,
    hitTestPoint,
    listGroups,
    loadMovie,
    random,
    releaseGroup,
    removeMovieClip,
    renderMovie,
    resolvePath,
    setRotation,
    setText,
    setX,
    setY,
    stop,
    tickMovie
} from "../movie/moviePlayer.js";

const HAND_DEPTH = 1000;
const PIZZA_DEPTH = 1;
const PIZZA_START = [-240, 375];
const PIZZA_END = 900;
const DROP_FIRST = 1001;
const DROP_LAST = 1010;
const DROP_SLOTS = 20;
const DROP_CLEANUP = 1101;
const SPLAT_FIRST = -300;
const SPLAT_WRAP = -2;
const SAUCE_READY = -10;
const OVERFLOW_SPLAT = -111;
const SAUCE_OFFSET = 100;
const MAX_ORDERS = 40;
const MAX_FAILURES = 5;
const CANDY_ORDERS = 24;
const STREAK_LENGTH = 30;
const ZIP_STRENGTH = 30;
const BELTS = 10;

const SAUCES = {
    normalsauce: {
        layer: "sauce",
        other: "hotsauce",
        placed: "normalsaucePLACED",
        bin: ["usingnormalsauce", "usingchocolatesauce"],
        hand: ["normalsauce", "chocolatesauce"],
        splat: ["splat_normalsauce", "splat_chocolatesauce"],
        drop: ["dropsauce", "dropchocolatesauce"],
        thrown: 0
    },
    hotsauce: {
        layer: "hotsauce",
        other: "sauce",
        placed: "hotsaucePLACED",
        bin: ["usinghotsauce", "usingpinkicing"],
        hand: ["hotsauce", "pinkicing"],
        splat: ["splat_hotsauce", "splat_pinkicing"],
        drop: ["drophotsauce", "droppinkicing"],
        thrown: 1
    }
};

const CHEESE = {
    hand: ["cheese", "sprinkles"],
    placed: ["placed", "placedcandy"],
    drop: ["dropcheese", "dropsprinkles"],
    thrown: 2
};

const CANDY_BINS = {
    ingredients_sauces: "normalcandy",
    ingredients_cheese: "sprinkles",
    ingredients_topping1: "liquorice",
    ingredients_topping2: "chocolatechips",
    ingredients_topping3: "marshmellows",
    ingredients_topping4: "jellybeans"
};

const INGREDIENT_BUTTONS = {
    b607: "normalsauce",
    b608: "hotsauce",
    b609: "cheese",
    b610: "topping1",
    b611: "topping2",
    b612: "topping3",
    b613: "topping4"
};

const ORDER_MARKS = [["sauce", "normalsaucePLACED"], ["hotsauce", "hotsaucePLACED"], ["cheese", "cheesePLACED"]];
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

export function resetGameState(scene) {
    scene.gameState = {
        stamps: []
    };
    scene.loopSound = null;
}

export function startMovie(scene, parent) {
    const scripts = {
        frames: createFrameScripts(scene),
        clipEvents: {},
        buttons: createButtonActions(scene),
        ops: createOps(scene),
        playSound: (name) => {
            playSound(scene, name);
        }
    };

    const movie = createMovie(scene, scripts);
    movie.view = createMovieView(scene, parent);
    scene.movie = movie;

    return movie;
}

export function tick(scene) {
    tickMovie(scene.movie);
}

export function render(scene) {
    renderMovie(scene.movie, scene.bodyColor);
}

export function releaseAllGroups(scene) {
    destroyMasks(scene.movie.view);
    for(const group of listGroups()) {
        if(scene.textures.exists(groupKey(group))) {
            releaseGroup(scene.movie, group);
        }
    }
}

function vars(scene) {
    return scene.movie.root.vars;
}

function named(scene, path) {
    return getChild(scene.movie.root, path);
}

function pick(game, pair) {
    return pair[game.candyMODE ? 1 : 0];
}

function sendStamp(scene, id) {
    // TODO: stamps are not saved anywhere yet
    scene.gameState.stamps.push(id);
}

// main timeline

function createFrameScripts(scene) {
    const scripts = {
        "root:1": (clip) => {
            stop(clip);
            gotoAndPlay(clip, 2);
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
    stop(clip);
    const title = getChild(clip, "title_mc");
    loadMovie(getChild(title, "titlescreen_mc.titleImage"), "title");
    setText(getChild(title, "ui_play"), getLocaleText("ui_play"));
    setText(getChild(title, "ui_instructions"), getLocaleText("title_instructions"));

    const handle = getChild(title, "titlescreen_mc.switch_mc.switch_handle");
    handle.onRelease = () => toggleCandy(clip, title);
    clip.vars.candyMODE = false;
}

function toggleCandy(clip, title) {
    const game = clip.vars;
    game.candyMODE = !game.candyMODE;
    gotoAndStop(getChild(title, "titlescreen_mc.switch_mc"), game.candyMODE ? 2 : 1);
}

function gameFrame(scene, clip) {
    stop(clip);
    for(const id of STATUS_TEXTS) {
        setText(getChild(clip, id), getLocaleText(id));
    }

    const game = clip.vars;
    Object.assign(game, structuredClone(uiData.startState));
    game.drops = {};
    for(let n = DROP_FIRST; n < DROP_FIRST + DROP_SLOTS; n++) {
        game.drops[n] = { x: 0, y: 20, rotate: false };
    }

    game.handX = [];
    game.handY = [];

    const hand = attachMovie(clip, "hand", "hand", HAND_DEPTH);
    setX(hand, scene.movie.mouse.x);
    setY(hand, scene.movie.mouse.y);
    placePizza(scene);

    if(game.candyMODE) {
        sendStamp(scene, uiData.stamps.candy);
        for(const [name, frame] of Object.entries(CANDY_BINS)) {
            gotoAndStop(getChild(clip, name), frame);
        }

        gotoAndStop(getChild(clip, "orderscreen"), CANDY_ORDERS + 1);
    }

    clip.onEnterFrame = () => gameLoop(scene);
}

function resultsFrame(clip) {
    stop(clip);
    const game = clip.vars;
    for(const [name, id] of Object.entries(RESULT_LABELS)) {
        setText(getChild(clip, name), getLocaleText(id));
    }

    for(const [name, field] of Object.entries(RESULT_VALUES)) {
        setText(getChild(clip, name), game[field]);
    }

    game.gameMODE = "gameover";
    removeMovieClip(getChild(clip, "pizza"));
    gotoAndStop(getChild(clip, "hand"), "none");
    for(let n = DROP_FIRST; n < DROP_CLEANUP; n++) {
        removeMovieClip(getChild(clip, `droppedtopping${n}`));
    }
}

// game loop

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
    setX(hand, mouse.x);
    setY(hand, mouse.y);

    MODES[game.gameMODE](scene);
    useIngredient(scene, game.ingredient);
    game.coins = game.score + game.tips;

    const pizza = named(scene, "pizza");
    updateSpeed(game, pizza);
    updateOrderMarks(scene, game);
    updateBase(game, pizza);
    updateStrength(game, mouse);
    moveDrops(scene, game);
    checkEnd(scene, game);
}

function updateSpeed(game, pizza) {
    if(game.splatN > OVERFLOW_SPLAT) {
        game.pizzaspeed += 1;
        overflowSauce(game, getChild(pizza, "overflow"));
        return;
    }

    const row = uiData.speeds.find((speed) => game.handicap <= speed.max);
    if(row != null) {
        game.pizzaspeed = game.candyMODE ? row.candy : row.normal;
    }
}

function overflowSauce(game, overflow) {
    if(game.normalsaucePLACED) {
        gotoAndStop(overflow, pick(game, ["explode", "explodecandy"]));
        return;
    }

    if(game.hotsaucePLACED) {
        gotoAndStop(overflow, pick(game, ["explodehot", "explodehotcandy"]));
    }
}

function updateOrderMarks(scene, game) {
    const screen = named(scene, "orderscreen");
    for(const [name, field] of ORDER_MARKS) {
        markOrder(getChild(screen, name), game[field]);
    }

    for(let n = 1; n <= 4; n++) {
        markOrder(getChild(screen, `top${n}`), game.toppings[n - 1] >= game[`Ntopping${n}REQUESTED`]);
    }
}

function markOrder(clip, done) {
    gotoAndStop(clip, done ? "check" : "none");
}

function updateBase(game, pizza) {
    const base = getChild(pizza, "base");
    if(game.normalsaucePLACED) {
        gotoAndStop(base, pick(game, ["normalsauce", "chocolatesauce"]));
        return;
    }

    if(game.hotsaucePLACED) {
        gotoAndStop(base, pick(game, ["hotsauce", "pinkicing"]));
        return;
    }

    gotoAndStop(base, "empty");
}

function updateStrength(game, mouse) {
    trackHand(game.handX, mouse.x);
    trackHand(game.handY, mouse.y);
    game.strengthY = clamp((game.handY[2] - game.handY[0] + 60) / 3, -20, 40);
    game.strengthX = clamp((game.handX[2] - game.handX[0]) / 3, -30, 30);
}

function trackHand(list, value) {
    list.unshift(value);
    list.length = 3;
}

// NaN has to survive like it does in the swf
function clamp(value, low, high) {
    if(value > high) {
        return high;
    }

    if(value < low) {
        return low;
    }

    return value;
}

function moveDrops(scene, game) {
    for(let n = DROP_FIRST; n <= DROP_LAST; n++) {
        const speed = game.drops[n];
        speed.y = settle(speed.y, 20, 1);
        speed.x = settle(speed.x, 0, 0.5);

        const drop = named(scene, `droppedtopping${n}`);
        if(drop == null) {
            continue;
        }

        setY(drop, getY(drop) + speed.y);
        setX(drop, getX(drop) + speed.x);
        if(speed.rotate) {
            setRotation(drop, getRotation(drop) + speed.x);
        }
    }
}

function settle(value, target, step) {
    const rounded = Math.round(value);
    if(rounded > target) {
        return value - step;
    }

    if(rounded < target) {
        return value + step;
    }

    return target;
}

function checkEnd(scene, game) {
    const root = scene.movie.root;
    if(game.failures >= MAX_FAILURES) {
        game.gameplay = false;
        gotoAndStop(root, game.pizzasmade <= 1 ? "endlame" : "endlose");
    }

    if(game.ordersmade >= MAX_ORDERS) {
        game.gameplay = false;
        gotoAndStop(root, game.pizzasmade >= MAX_ORDERS ? "endperfect" : "endwin");
    }
}

// pizzas

function placePizza(scene) {
    const pizza = attachMovie(scene.movie.root, "pizza", "pizza", PIZZA_DEPTH);
    setX(pizza, PIZZA_START[0]);
    setY(pizza, PIZZA_START[1]);
    vars(scene).gameMODE = "makeorder";
}

function makeOrder(scene) {
    const game = vars(scene);
    const possible = game.candyMODE ? CANDY_ORDERS : Math.round(game.pizzasmade);
    game.possibleorders = Math.min(possible, game.maxpossibleorders);
    if(game.perfectpizza) {
        game.order = random(game.possibleorders) + 1;
        game.perfectpizza = false;
    }

    gotoAndStop(named(scene, "orderscreen"), game.order + (game.candyMODE ? CANDY_ORDERS : 0));
    game.gameMODE = "loadpizzas";
}

function loadPizzas(scene) {
    const game = vars(scene);
    let toppingsOk = true;
    for(let n = 1; n <= 4; n++) {
        if(!checkTopping(game, n)) {
            toppingsOk = false;
        }
    }

    const saucesOk = game.normalsaucePLACED === game.normalsauceREQUESTED && game.hotsaucePLACED === game.hotsauceREQUESTED;
    game.perfectpizza = saucesOk && game.cheesePLACED === game.cheeseREQUESTED && toppingsOk;
    if(game.perfectpizza) {
        game.speedboost += 1;
    }

    const pizza = named(scene, "pizza");
    game.normalsaucePLACED = sauceCovers(pizza, "sauce");
    game.hotsaucePLACED = sauceCovers(pizza, "hotsauce");
    if(getX(pizza) < PIZZA_END) {
        setX(pizza, getX(pizza) + game.pizzaspeed + game.speedboost);
        return;
    }

    game.gameMODE = "removepizza";
}

function checkTopping(game, n) {
    const count = game.toppings[n - 1];
    if(game[`topping${n}REQUESTED`] === true) {
        return count >= game[`Ntopping${n}REQUESTED`];
    }

    if(count === 0) {
        return true;
    }

    // extra toppings speed the pizza up
    game.speedboost += 1;

    return false;
}

function sauceCovers(pizza, layerName) {
    const layer = getChild(pizza, layerName);
    const x = getX(pizza);
    const y = getY(pizza);

    return uiData.sauceParts.every((name) => {
        const part = getChild(pizza, name);

        return hitTestPoint(layer, getX(part) + x, getY(part) + y);
    });
}

function removePizza(scene) {
    const game = vars(scene);
    const popup = named(scene, "txt_popup");
    if(game.perfectpizza) {
        servePizza(scene, game, popup);
    }

    if(!game.perfectpizza) {
        failPizza(scene, game);
    }

    game.ordersmade += 1;
    game.pizzasleft -= 1;
    game.streak.unshift(game.perfectpizza);
    game.streak.length = Math.min(game.streak.length, STREAK_LENGTH);

    const streak = countStreak(game.streak);
    const combo = uiData.combos.find((row) => streak >= row.need);
    if(combo != null) {
        gotoAndStop(popup, combo.frame);
        game.tips += combo.tip;
    }

    removeMovieClip(named(scene, "pizza"));
    resetPizza(game);
    game.gameMODE = "placepizza";
}

function servePizza(scene, game, popup) {
    game.consecutivePizzas++;
    countOrder(scene, game);

    const streakStamp = uiData.stamps.streaks[game.consecutivePizzas];
    if(streakStamp != null) {
        sendStamp(scene, streakStamp);
    }

    if(game.candyMODE && game.consecutivePizzas === MAX_ORDERS) {
        sendStamp(scene, uiData.stamps.candyPerfect);
    }

    game.handicap += 1;
    gotoAndStop(popup, "perfect");
    if(game.candyMODE) {
        gotoAndStop(getChild(popup, "earned"), "tip10");
    }

    game.pizzasmade += 1;
    game.score += game.candyMODE ? 10 : 5;
}

function countOrder(scene, game) {
    const rows = uiData.stamps.orders;
    for(let idx = 0; idx < rows.length; idx++) {
        const row = rows[idx];
        if(row.order !== game.order || row.candy !== game.candyMODE) {
            continue;
        }

        game.orderCounts[idx]++;
        if(game.orderCounts[idx] === 3) {
            sendStamp(scene, row.stamp);
        }
    }
}

function failPizza(scene, game) {
    game.consecutivePizzas = 0;
    game.handicap -= 1;
    game.failures += 1;
    if(game.failures === 3 && game.messOfKitchen) {
        sendStamp(scene, uiData.stamps.foodFiasco);
    }
}

function countStreak(streak) {
    let count = 0;
    while(count < streak.length && streak[count]) {
        count++;
    }

    return count;
}

function resetPizza(game) {
    game.normalsaucePLACED = false;
    game.hotsaucePLACED = false;
    game.cheesePLACED = false;
    game.toppings = [0, 0, 0, 0];
    game.splatN = SPLAT_FIRST;
    game.speedboost = 0;
}

// ingredients

function useIngredient(scene, name) {
    if(SAUCES[name] != null) {
        useSauce(scene, SAUCES[name]);
        return;
    }

    if(name === "cheese") {
        useCheese(scene);
        return;
    }

    if(name.startsWith("topping")) {
        useTopping(scene, Number(name.slice(7)));
        return;
    }

    gotoAndStop(named(scene, "ingredients_sauces"), pick(vars(scene), ["normal", "normalcandy"]));
    gotoAndStop(named(scene, "hand"), "none");
}

function useSauce(scene, sauce) {
    const game = vars(scene);
    const hand = named(scene, "hand");
    const mouse = scene.movie.mouse;
    const pouring = game.mouseisdown && game.splatN < SAUCE_READY;
    gotoAndStop(named(scene, "ingredients_sauces"), pick(game, sauce.bin));
    if(!game.mouseisdown) {
        gotoAndStop(hand, pick(game, sauce.hand));
    }

    if(pouring) {
        gotoAndStop(hand, pick(game, sauce.hand) + "_use");
    }

    const pizza = named(scene, "pizza");
    if(pouring && hitTestPoint(pizza, mouse.x, mouse.y + SAUCE_OFFSET)) {
        pourSauce(game, sauce, pizza, mouse);
        return;
    }

    if(!game.mouseisdown) {
        throwItem(scene, pick(game, sauce.drop), null, true, sauce.thrown);
    }
}

function pourSauce(game, sauce, pizza, mouse) {
    if(!game[sauce.placed]) {
        const layer = getChild(pizza, sauce.layer);
        const splat = attachMovie(layer, pick(game, sauce.splat), `splat${game.splatN}`, game.splatN);
        setX(splat, mouse.x - getX(pizza));
        setY(splat, mouse.y - getY(pizza) + SAUCE_OFFSET);
        gotoAndStop(splat, random(4) + 1);
        clearSplats(getChild(pizza, sauce.other));
    }

    game.splatN += 1;
    if(game.splatN > SPLAT_WRAP) {
        game.splatN = SPLAT_FIRST;
    }
}

function clearSplats(layer) {
    for(const child of layer?.children ?? []) {
        if(child.name?.startsWith("splat")) {
            gotoAndStop(child, "gone");
        }
    }
}

function useCheese(scene) {
    const game = vars(scene);
    const mouse = scene.movie.mouse;
    gotoAndStop(named(scene, "hand"), pick(game, CHEESE.hand));
    if(game.mouseisdown) {
        return;
    }

    const pizza = named(scene, "pizza");
    if(hitTestPoint(pizza, mouse.x, mouse.y)) {
        gotoAndStop(getChild(pizza, "cheese"), pick(game, CHEESE.placed));
        game.cheesePLACED = true;
        game.ingredient = "none";
        playSound(scene, "3");

        return;
    }

    throwItem(scene, pick(game, CHEESE.drop), null, false, CHEESE.thrown);
}

function useTopping(scene, n) {
    const game = vars(scene);
    const mouse = scene.movie.mouse;
    const hand = named(scene, "hand");
    const label = game.candyMODE ? `topping${n}candy` : `topping${n}`;
    gotoAndStop(hand, label);
    gotoAndStop(getChild(hand, "topping"), game.toppingframe);
    if(game.mouseisdown) {
        return;
    }

    const pizza = named(scene, "pizza");
    if(hitTestPoint(pizza, mouse.x, mouse.y) && !game.perfectpizza) {
        placeTopping(scene, game, pizza, label, n);
        return;
    }

    const kind = uiData.toppingKinds[game.candyMODE ? "candy" : "normal"][n - 1];
    throwItem(scene, "drop" + kind, game.toppingframe, true, 2 + n);
}

function placeTopping(scene, game, pizza, label, n) {
    const mouse = scene.movie.mouse;
    const layer = getChild(pizza, "topping");
    const piece = attachMovie(layer, "toppings", `splat${game.toppingsN}`, game.toppingsN);
    setX(piece, mouse.x - getX(pizza));
    setY(piece, mouse.y - getY(pizza));
    gotoAndStop(piece, label);
    gotoAndStop(getChild(piece, "topping"), game.toppingframe);
    playSound(scene, "3");

    game.toppingsN += 1;
    if(game.toppingsN > SPLAT_WRAP) {
        game.toppingsN = SPLAT_FIRST;
    }

    game.toppings[n - 1] += 1;
    game.ingredient = "none";
}

function throwItem(scene, exportName, frame, rotate, thrownIdx) {
    const game = vars(scene);
    const mouse = scene.movie.mouse;
    game.ingredient = "none";
    gotoAndStop(named(scene, "hand"), "none");
    game.thrown[thrownIdx] = true;
    checkMessOfKitchen(scene, game);

    const drop = attachMovie(scene.movie.root, exportName, `droppedtopping${game.dropN}`, game.dropN);
    setX(drop, mouse.x);
    setY(drop, mouse.y);
    if(frame != null) {
        gotoAndStop(drop, frame);
    }

    const speed = game.drops[game.dropN];
    speed.rotate = rotate;
    speed.x -= game.strengthX;
    speed.y -= game.strengthY;

    game.dropN += 1;
    if(game.dropN > DROP_LAST) {
        game.dropN = DROP_FIRST;
    }

    if(Math.abs(game.strengthX) >= ZIP_STRENGTH) {
        playSound(scene, "zip");
    }
}

function checkMessOfKitchen(scene, game) {
    if(game.earnedFoodFiasco || !game.thrown.every(Boolean)) {
        return;
    }

    game.messOfKitchen = true;
    if(game.failures === 3) {
        game.earnedFoodFiasco = true;
        sendStamp(scene, uiData.stamps.foodFiasco);
    }
}

// buttons

function createButtonActions(scene) {
    const close = {
        release: () => getCoins(scene)
    };

    const actions = {
        b524: {
            release: (button) => gotoAndStop(button.parent.parent, "rush")
        },
        b525: {
            release: (button) => gotoAndStop(button.parent, "intructions")
        },
        b578: {
            release: (button) => gotoAndStop(button.parent.parent.parent, "rush")
        },
        b649: {
            release: () => quitGame(scene)
        },
        b532: close,
        b651: close,
        b666: close,
        b669: close
    };

    for(const [key, name] of Object.entries(INGREDIENT_BUTTONS)) {
        actions[key] = {
            press: (button) => pickIngredient(button.parent.parent, name)
        };
    }

    return actions;
}

function pickIngredient(timeline, name) {
    const game = timeline.vars;
    if(game.ingredient === name) {
        game.ingredient = "none";
        return;
    }

    game.ingredient = name;
    if(SAUCES[name] != null) {
        return;
    }

    gotoAndStop(getChild(timeline, "ingredients_sauces"), game.candyMODE ? "candy" : "normal");
    if(name !== "cheese") {
        game.toppingframe = random(3) + 1;
    }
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

// clip ops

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
            scene.loopSound = playSound(scene, name, loops);
        },
        stopLoopSound: () => {
            stopSound(scene.loopSound);
            scene.loopSound = null;
        },
        dropRemove: (clip, limit) => {
            stop(clip);
            clip.onEnterFrame = () => {
                if(getY(clip) >= limit) {
                    removeMovieClip(clip);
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
    for(let i = 0; i < BELTS; i++) {
        const belt = getChild(clip, `conv${i}`);
        if(getX(belt) > 500) {
            setX(belt, getX(belt) - 1000);
        }

        setX(belt, getX(belt) + step);
    }
}
