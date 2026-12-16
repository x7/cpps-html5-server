import { playSound } from "../movie/movieGameHelper.js";
import { hitTestPoint, random } from "../movie/moviePlayer.js";
import { named, pick, sendStamp, vars } from "./pizzatronGame.js";
import { SAUCE_READY } from "./pizzatronOrders.js";

export const DROP_FIRST = 1001;
const DROP_LAST = 1010;
export const DROP_SLOTS = 20;
export const DROP_CLEANUP = 1101;
export const SPLAT_FIRST = -300;
const SPLAT_WRAP = -2;
export const OVERFLOW_SPLAT = -111;
const SAUCE_OFFSET = 100;
const ZIP_STRENGTH = 30;
const ALL_INGREDIENTS = 7;
const DROP_SOUND = "3";

const SAUCES = {
    normalsauce: {
        layer: "sauce",
        other: "hotsauce",
        placed: "normalsaucePLACED",
        bin: { normal: "usingnormalsauce", candy: "usingchocolatesauce" },
        hand: { normal: "normalsauce", candy: "chocolatesauce" },
        splat: { normal: "splat_normalsauce", candy: "splat_chocolatesauce" },
        drop: { normal: "dropsauce", candy: "dropchocolatesauce" }
    },
    hotsauce: {
        layer: "hotsauce",
        other: "sauce",
        placed: "hotsaucePLACED",
        bin: { normal: "usinghotsauce", candy: "usingpinkicing" },
        hand: { normal: "hotsauce", candy: "pinkicing" },
        splat: { normal: "splat_hotsauce", candy: "splat_pinkicing" },
        drop: { normal: "drophotsauce", candy: "droppinkicing" }
    }
};

const CHEESE = {
    hand: { normal: "cheese", candy: "sprinkles" },
    placed: { normal: "placed", candy: "placedcandy" },
    drop: { normal: "dropcheese", candy: "dropsprinkles" }
};

export const CANDY_BINS = {
    ingredients_sauces: "normalcandy",
    ingredients_cheese: "sprinkles",
    ingredients_topping1: "liquorice",
    ingredients_topping2: "chocolatechips",
    ingredients_topping3: "marshmellows",
    ingredients_topping4: "jellybeans"
};

export function overflowSauce(game, overflow) {
    if(game.normalsaucePLACED) {
        overflow?.gotoAndStop(pick(game, { normal: "explode", candy: "explodecandy" }));
        return;
    }

    if(game.hotsaucePLACED) {
        overflow?.gotoAndStop(pick(game, { normal: "explodehot", candy: "explodehotcandy" }));
    }
}

export function updateBase(game, pizza) {
    const base = pizza?.child("base");
    if(game.normalsaucePLACED) {
        base?.gotoAndStop(pick(game, { normal: "normalsauce", candy: "chocolatesauce" }));
        return;
    }

    if(game.hotsaucePLACED) {
        base?.gotoAndStop(pick(game, { normal: "hotsauce", candy: "pinkicing" }));
        return;
    }

    base?.gotoAndStop("empty");
}

export function updateStrength(game, mouse) {
    trackHand(game.handX, mouse.x);
    trackHand(game.handY, mouse.y);
    game.strengthY = clamp((game.handY[2] - game.handY[0] + 60) / 3, -20, 40);
    game.strengthX = clamp((game.handX[2] - game.handX[0]) / 3, -30, 30);
}

function trackHand(list, value) {
    list.unshift(value);
    list.length = 3;
}

function clamp(value, low, high) {
    if(value > high) {
        return high;
    }

    if(value < low) {
        return low;
    }

    return value;
}

export function moveDrops(scene, game) {
    for(let number = DROP_FIRST; number <= DROP_LAST; number++) {
        const speed = game.drops[number];
        speed.y = settle(speed.y, 20, 1);
        speed.x = settle(speed.x, 0, 0.5);

        const drop = named(scene, `droppedtopping${number}`);
        if(drop == null) {
            continue;
        }

        drop.y += speed.y;
        drop.x += speed.x;
        if(speed.rotate) {
            drop.angle += speed.x;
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

export function useIngredient(scene, name) {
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

    named(scene, "ingredients_sauces")?.gotoAndStop(pick(vars(scene), { normal: "normal", candy: "normalcandy" }));
    named(scene, "hand").gotoAndStop("none");
}

function useSauce(scene, sauce) {
    const game = vars(scene);
    const hand = named(scene, "hand");
    const mouse = scene.movie.mouse;
    const pouring = game.mouseisdown && game.splatN < SAUCE_READY;
    named(scene, "ingredients_sauces").gotoAndStop(pick(game, sauce.bin));
    if(!game.mouseisdown) {
        hand.gotoAndStop(pick(game, sauce.hand));
    }

    if(pouring) {
        hand.gotoAndStop(pick(game, sauce.hand) + "_use");
    }

    const pizza = named(scene, "pizza");
    if(pouring && hitTestPoint(pizza, mouse.x, mouse.y + SAUCE_OFFSET)) {
        pourSauce(game, sauce, pizza, mouse);
        return;
    }

    if(!game.mouseisdown) {
        throwItem(scene, pick(game, sauce.drop), null, true);
    }
}

function pourSauce(game, sauce, pizza, mouse) {
    if(!game[sauce.placed]) {
        const layer = pizza.child(sauce.layer);
        const splat = layer.attach(pick(game, sauce.splat), `splat${game.splatN}`, game.splatN);
        splat.x = mouse.x - pizza.x;
        splat.y = mouse.y - pizza.y + SAUCE_OFFSET;
        splat.gotoAndStop(random(4) + 1);
        clearSplats(pizza.child(sauce.other));
    }

    game.splatN += 1;
    if(game.splatN > SPLAT_WRAP) {
        game.splatN = SPLAT_FIRST;
    }
}

function clearSplats(layer) {
    for(const child of layer?.children ?? []) {
        if(child.name?.startsWith("splat")) {
            child.gotoAndStop("gone");
        }
    }
}

function useCheese(scene) {
    const game = vars(scene);
    const mouse = scene.movie.mouse;
    named(scene, "hand").gotoAndStop(pick(game, CHEESE.hand));
    if(game.mouseisdown) {
        return;
    }

    const pizza = named(scene, "pizza");
    if(hitTestPoint(pizza, mouse.x, mouse.y)) {
        pizza.child("cheese").gotoAndStop(pick(game, CHEESE.placed));
        game.cheesePLACED = true;
        game.ingredient = "none";
        playSound(scene, DROP_SOUND);

        return;
    }

    throwItem(scene, pick(game, CHEESE.drop), null, false);
}

function useTopping(scene, number) {
    const game = vars(scene);
    const mouse = scene.movie.mouse;
    const hand = named(scene, "hand");
    const label = game.candyMODE ? `topping${number}candy` : `topping${number}`;
    hand.gotoAndStop(label);
    hand.child("topping").gotoAndStop(game.toppingframe);
    if(game.mouseisdown) {
        return;
    }

    const pizza = named(scene, "pizza");
    if(hitTestPoint(pizza, mouse.x, mouse.y) && !game.perfectpizza) {
        placeTopping(scene, game, pizza, label, number);
        return;
    }

    const kind = scene.ui.toppingKinds[game.candyMODE ? "candy" : "normal"][number - 1];
    throwItem(scene, "drop" + kind, game.toppingframe, true);
}

function placeTopping(scene, game, pizza, label, number) {
    const mouse = scene.movie.mouse;
    const layer = pizza.child("topping");
    const piece = layer.attach("toppings", `splat${game.toppingsN}`, game.toppingsN);
    piece.x = mouse.x - pizza.x;
    piece.y = mouse.y - pizza.y;
    piece.gotoAndStop(label);
    piece.child("topping").gotoAndStop(game.toppingframe);
    playSound(scene, DROP_SOUND);

    game.toppingsN += 1;
    if(game.toppingsN > SPLAT_WRAP) {
        game.toppingsN = SPLAT_FIRST;
    }

    game.toppings[number - 1] += 1;
    game.ingredient = "none";
}

function throwItem(scene, exportName, frame, rotate) {
    const game = vars(scene);
    const mouse = scene.movie.mouse;
    game.thrown.add(game.ingredient);
    game.ingredient = "none";
    named(scene, "hand").gotoAndStop("none");
    checkMessOfKitchen(scene, game);

    const drop = scene.movie.root.attach(exportName, `droppedtopping${game.dropN}`, game.dropN);
    drop.x = mouse.x;
    drop.y = mouse.y;
    if(frame != null) {
        drop.gotoAndStop(frame);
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
    if(game.earnedFoodFiasco || game.thrown.size < ALL_INGREDIENTS) {
        return;
    }

    game.messOfKitchen = true;
    if(game.failures === 3) {
        game.earnedFoodFiasco = true;
        sendStamp(scene, scene.ui.stamps.foodFiasco);
    }
}

export function pickIngredient(timeline, name) {
    const game = timeline.vars;
    if(game.ingredient === name) {
        game.ingredient = "none";
        return;
    }

    game.ingredient = name;
    if(SAUCES[name] != null) {
        return;
    }

    timeline.child("ingredients_sauces").gotoAndStop(game.candyMODE ? "candy" : "normal");
    if(name !== "cheese") {
        game.toppingframe = random(3) + 1;
    }
}
