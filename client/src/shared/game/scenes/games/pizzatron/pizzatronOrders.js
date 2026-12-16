import { hitTestPoint, random } from "../movie/moviePlayer.js";
import { named, PIZZA_DEPTH, sendStamp, vars } from "./pizzatronGame.js";
import { SPLAT_FIRST } from "./pizzatronToppings.js";

const PIZZA_START = { x: -240, y: 375 };
const PIZZA_END = 900;
export const SAUCE_READY = -10;
const MAX_ORDERS = 40;
const MAX_FAILURES = 5;
export const CANDY_ORDERS = 24;
const STREAK_LENGTH = 30;

export function updateOrderMarks(scene, game) {
    const screen = named(scene, "orderscreen");
    markOrder(screen?.child("sauce"), game.normalsaucePLACED);
    markOrder(screen?.child("hotsauce"), game.hotsaucePLACED);
    markOrder(screen?.child("cheese"), game.cheesePLACED);
    for(let number = 1; number <= 4; number++) {
        markOrder(screen?.child(`top${number}`), game.toppings[number - 1] >= game[`Ntopping${number}REQUESTED`]);
    }
}

function markOrder(clip, done) {
    clip?.gotoAndStop(done ? "check" : "none");
}

export function checkEnd(scene, game) {
    const root = scene.movie.root;
    if(game.failures >= MAX_FAILURES) {
        game.gameplay = false;
        root.gotoAndStop(game.pizzasmade <= 1 ? "endlame" : "endlose");
    }

    if(game.ordersmade >= MAX_ORDERS) {
        game.gameplay = false;
        root.gotoAndStop(game.pizzasmade >= MAX_ORDERS ? "endperfect" : "endwin");
    }
}

export function placePizza(scene) {
    const pizza = scene.movie.root.attach("pizza", "pizza", PIZZA_DEPTH);
    pizza.x = PIZZA_START.x;
    pizza.y = PIZZA_START.y;
    vars(scene).gameMODE = "makeorder";
}

export function makeOrder(scene) {
    const game = vars(scene);
    const possible = game.candyMODE ? CANDY_ORDERS : Math.round(game.pizzasmade);
    game.possibleorders = Math.min(possible, game.maxpossibleorders);
    if(game.perfectpizza) {
        game.order = random(game.possibleorders) + 1;
        game.perfectpizza = false;
    }

    named(scene, "orderscreen").gotoAndStop(game.order + (game.candyMODE ? CANDY_ORDERS : 0));
    game.gameMODE = "loadpizzas";
}

export function loadPizzas(scene) {
    const game = vars(scene);
    let toppingsOk = true;
    for(let number = 1; number <= 4; number++) {
        if(!checkTopping(game, number)) {
            toppingsOk = false;
        }
    }

    const saucesOk = game.normalsaucePLACED === game.normalsauceREQUESTED && game.hotsaucePLACED === game.hotsauceREQUESTED;
    game.perfectpizza = saucesOk && game.cheesePLACED === game.cheeseREQUESTED && toppingsOk;
    if(game.perfectpizza) {
        game.speedboost += 1;
    }

    const pizza = named(scene, "pizza");
    game.normalsaucePLACED = sauceCovers(scene, pizza, "sauce");
    game.hotsaucePLACED = sauceCovers(scene, pizza, "hotsauce");
    if(pizza.x < PIZZA_END) {
        pizza.x += game.pizzaspeed + game.speedboost;
        return;
    }

    game.gameMODE = "removepizza";
}

function checkTopping(game, number) {
    const count = game.toppings[number - 1];
    if(game[`topping${number}REQUESTED`] === true) {
        return count >= game[`Ntopping${number}REQUESTED`];
    }

    if(count === 0) {
        return true;
    }

    game.speedboost += 1;

    return false;
}

function sauceCovers(scene, pizza, layerName) {
    const layer = pizza.child(layerName);
    const x = pizza.x;
    const y = pizza.y;

    return scene.ui.sauceParts.every((name) => {
        const part = pizza.child(name);

        return hitTestPoint(layer, part.x + x, part.y + y);
    });
}

export function removePizza(scene) {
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
    const combo = scene.ui.combos.find((row) => streak >= row.need);
    if(combo != null) {
        popup?.gotoAndStop(combo.frame);
        game.tips += combo.tip;
    }

    named(scene, "pizza").remove();
    resetPizza(game);
    game.gameMODE = "placepizza";
}

function servePizza(scene, game, popup) {
    game.consecutivePizzas++;
    countOrder(scene, game);

    const streakStamp = scene.ui.stamps.streaks[game.consecutivePizzas];
    if(streakStamp != null) {
        sendStamp(scene, streakStamp);
    }

    if(game.candyMODE && game.consecutivePizzas === MAX_ORDERS) {
        sendStamp(scene, scene.ui.stamps.candyPerfect);
    }

    game.handicap += 1;
    popup?.gotoAndStop("perfect");
    if(game.candyMODE) {
        popup?.child("earned")?.gotoAndStop("tip10");
    }

    game.pizzasmade += 1;
    game.score += game.candyMODE ? 10 : 5;
}

function countOrder(scene, game) {
    const rows = scene.ui.stamps.orders;
    const position = rows.findIndex(({ order, candy }) => order === game.order && candy === game.candyMODE);
    if(position === -1) {
        return;
    }

    game.orderCounts[position]++;
    if(game.orderCounts[position] === 3) {
        sendStamp(scene, rows[position].stamp);
    }
}

function failPizza(scene, game) {
    game.consecutivePizzas = 0;
    game.handicap -= 1;
    game.failures += 1;
    if(game.failures === 3 && game.messOfKitchen) {
        sendStamp(scene, scene.ui.stamps.foodFiasco);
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
