import { createEmptyMovieClip, findNamedChild, gotoAndStop, random, setText, setTextColor, swapToDepth } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { playSound } from "../../../../../shared/game/scenes/games/movie/movieSceneHelper.js";
import { CUSTOMER_COLORS, FPS, MAX_HEALTH, MAX_COMBO, NORMAL, SPECIAL_CUSTOMERS, SURVIVAL } from "./smoothiesmashData.js";
import { addItem, destroyItem, getArt, haltClip, isFinished, setMain } from "./smoothiesmashHelper.js";

const CARDS = 7;
const LOW_TIME_COLOR = "#c91a16";
const HUD_FRAMES = { [NORMAL]: "lvl", [SURVIVAL]: "surv" };
const CUSTOMER_STEPS = { approach: "wait", drink: "leave", leave: "gone" };

// background

export function createBackground(game, holder) {
    const background = addItem(game, holder, "BgMC", { update: updateBackground, halts: false });
    setMain(background, "title");

    return background;
}

export function showKitchen(game) {
    setMain(game.background, "lvl");
    setTread(game.background, "still");
}

function getTreadmill(background) {
    const art = getArt(background.clip, 2);

    return art == null ? null : findNamedChild(art, "treadmill");
}

function setTread(background, tread) {
    background.tread = tread;
    background.treadChanged = true;
}

export function bumpTreadmill(game) {
    setTread(game.background, "bump");
}

function updateBackground(game, background) {
    const treadmill = getTreadmill(background);
    if(background.treadChanged) {
        gotoAndStop(treadmill, background.tread);
        background.treadChanged = false;
    }

    if(background.tread === "bump" && isFinished(getArt(treadmill, 1))) {
        setTread(background, "still");
    }
}

export function haltBackground(game) {
    haltClip(getTreadmill(game.background));
}

// hud

export function createHud(game, holder) {
    const hud = addItem(game, holder, "HudMC", { update: updateTime, halts: false, isLow: false, lastChime: null });
    hud.customers = createEmptyMovieClip(hud.clip, "customerHolder", 1);
    hud.customerDepth = 0;

    return hud;
}

function getField(game, name) {
    return findNamedChild(getArt(game.hud.clip, 2), name);
}

export function showHud(game) {
    setMain(game.hud, HUD_FRAMES[game.mode]);
    setComboMeter(game);
    setDamageMeter(game);
    setScore(game);
    updateTime(game);
}

export function setScore(game) {
    setText(getField(game, "txt_score"), game.score);
}

export function setComboMeter(game) {
    if(game.mode === NORMAL) {
        gotoAndStop(getField(game, "combometer"), Math.min(game.combo, MAX_COMBO) + 1);
    }
}

export function setDamageMeter(game) {
    if(game.mode !== SURVIVAL) {
        return;
    }

    game.health = Math.max(0, Math.min(MAX_HEALTH, game.health));
    gotoAndStop(getField(game, "damagemeter"), Math.floor(game.health));
}

function updateTime(game) {
    const isNormal = game.mode === NORMAL;
    const frames = isNormal ? game.timeLimit - game.timePlayed : game.timePlayed;
    const total = Math.floor(frames / FPS);
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    setText(getField(game, "txt_time"), `${minutes}:${String(seconds).padStart(2, "0")}`);

    if(isNormal && total < 10) {
        warnTime(game, seconds);
    }
}

function warnTime(game, seconds) {
    const { hud } = game;
    if(!hud.isLow) {
        hud.isLow = true;
        gotoAndStop(getField(game, "clock"), "blink");
        setTextColor(getField(game, "txt_time"), LOW_TIME_COLOR);
    }

    if(seconds <= 5 && hud.lastChime !== seconds) {
        hud.lastChime = seconds;
        playSound(game.scene, "CountdownLow");
    }
}

// recipe cards

function showCard(game, idx, label) {
    const card = getField(game, `fruit${idx + 1}`);
    gotoAndStop(getArt(card, 1), label);

    return card;
}

export function showRecipe(game) {
    for(let i = 0; i < CARDS; i++) {
        gotoAndStop(getField(game, `fruit${i + 1}`), game.recipe[i] ?? "hide");
        showCard(game, i, "empty");
    }

    showCurrentCard(game);
}

export function showCurrentCard(game) {
    swapToDepth(showCard(game, game.ingredient, "current"), ++game.depth);
}

export function showFullCard(game) {
    showCard(game, game.ingredient, "full");
}

// customers

export function addCustomer(game, recipe) {
    const { hud } = game;
    const main = SPECIAL_CUSTOMERS[recipe] ?? "penguin";
    const customer = addItem(game, hud.customers, "CustomerMC", { x: 52, y: 430, sub: "approach", subChanged: true, update: updateCustomer });
    swapToDepth(customer.clip, --hud.customerDepth);
    gotoAndStop(customer.clip, main);
    if(main === "penguin") {
        customer.clip.bodyColor = CUSTOMER_COLORS[random(CUSTOMER_COLORS.length)];
    }

    game.customer = customer;
}

export function serveCustomer(game) {
    game.customer.sub = "drink";
    game.customer.subChanged = true;
}

function updateCustomer(game, customer) {
    if(customer.subChanged) {
        setMain(customer, customer.sub);
        customer.subChanged = false;
    }

    const next = CUSTOMER_STEPS[customer.sub];
    if(next != null && isFinished(getArt(customer.clip, 2))) {
        customer.sub = next;
        customer.subChanged = true;
    }

    if(customer.sub === "gone") {
        destroyItem(customer);
    }
}
