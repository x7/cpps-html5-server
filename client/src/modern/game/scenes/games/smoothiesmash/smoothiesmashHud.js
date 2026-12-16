import { findNamedChild, random } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { playSound } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { CUSTOMER_COLORS, FPS, MAX_HEALTH, MAX_COMBO, NORMAL, SURVIVAL } from "./smoothiesmashData.js";
import { addItem, destroyItem, getArt, haltClip, isFinished, setMain } from "./smoothiesmashHelper.js";

const CARDS = 7;
const LOW_TIME_COLOR = "#c91a16";
const HUD_FRAMES = { [NORMAL]: "lvl", [SURVIVAL]: "surv" };
const CUSTOMER_STEPS = { approach: "wait", drink: "leave", leave: "gone" };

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
        treadmill?.gotoAndStop(background.tread);
        background.treadChanged = false;
    }

    if(background.tread === "bump" && isFinished(getArt(treadmill, 1))) {
        setTread(background, "still");
    }
}

export function haltBackground(game) {
    haltClip(getTreadmill(game.background));
}

export function createHud(game, holder) {
    const hud = addItem(game, holder, "HudMC", { update: updateTime, halts: false, isLow: false, lastChime: null });
    hud.customers = hud.clip.createEmpty("customerHolder", 1);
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
    getField(game, "txt_score")?.setText(game.score);
}

export function setComboMeter(game) {
    if(game.mode === NORMAL) {
        getField(game, "combometer")?.gotoAndStop(Math.min(game.combo, MAX_COMBO) + 1);
    }
}

export function setDamageMeter(game) {
    if(game.mode !== SURVIVAL) {
        return;
    }

    game.health = Math.max(0, Math.min(MAX_HEALTH, game.health));
    getField(game, "damagemeter")?.gotoAndStop(Math.floor(game.health));
}

function updateTime(game) {
    const isNormal = game.mode === NORMAL;
    const frames = isNormal ? game.timeLimit - game.timePlayed : game.timePlayed;
    const total = Math.floor(frames / FPS);
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    getField(game, "txt_time")?.setText(`${minutes}:${String(seconds).padStart(2, "0")}`);

    if(isNormal && total < 10) {
        warnTime(game, seconds);
    }
}

function warnTime(game, seconds) {
    const { hud } = game;
    if(!hud.isLow) {
        hud.isLow = true;
        getField(game, "clock")?.gotoAndStop("blink");
        getField(game, "txt_time")?.setTextColor(LOW_TIME_COLOR);
    }

    if(seconds <= 5 && hud.lastChime !== seconds) {
        hud.lastChime = seconds;
        playSound(game.scene, "CountdownLow");
    }
}

function showCard(game, position, label) {
    const card = getField(game, `fruit${position + 1}`);
    getArt(card, 1)?.gotoAndStop(label);

    return card;
}

export function showRecipe(game) {
    for(let i = 0; i < CARDS; i++) {
        getField(game, `fruit${i + 1}`).gotoAndStop(game.recipe[i] ?? "hide");
        showCard(game, i, "empty");
    }

    showCurrentCard(game);
}

export function showCurrentCard(game) {
    showCard(game, game.ingredient, "current")?.setLayer(++game.depth);
}

export function showFullCard(game) {
    showCard(game, game.ingredient, "full");
}

export function addCustomer(game, name) {
    const { hud } = game;
    const customer = addItem(game, hud.customers, "CustomerMC", { x: 52, y: 430, sub: "approach", subChanged: true, update: updateCustomer });
    customer.clip.setLayer(--hud.customerDepth);
    customer.clip.gotoAndStop(name);
    if(name === "penguin") {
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
