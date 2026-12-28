import { createAnimation } from "../../../../animations/animations.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { findSpecialMove } from "../../../penguin/specialMoves.js";

const COINS_ATLAS = "cavemine-coins";
const SNOW_SHOVEL = 342;
const HARD_HATS = [403, 429, 674, 10403];
const DIG_INTERVAL = 2000;
const MAX_DIGS_IN_ONE_SPOT = 5;
const PENGUIN_HALF_WIDTH = 36;
const PENGUIN_HEIGHT = 70;
const PENGUIN_FEET = 20;
const JACKPOT = 100;
const COIN_AMOUNTS = [1, 2, 5, 10, 20, 50, JACKPOT];
const COIN_FRAMES = 29;
const JACKPOT_FRAMES = 39;
const COIN_DEPTH = 1000000;

export function loadDigCoins(scene) {
    scene.assetManager.load({
        scene: scene,
        type: ASSET_TYPES.MULTIATLAS,
        name: COINS_ATLAS,
        paths: [`assets/world/rooms/cavemine/${COINS_ATLAS}.json`]
    });
}

export function setupCoinDigging(scene, digging) {
    scene.digging = { ...digging, time: 0, lastSpot: null, digsInSpot: 0 };
    scene.events.once("shutdown", () => {
        scene.digging = null;
    });

    for(const amount of COIN_AMOUNTS) {
        const frames = amount === JACKPOT ? JACKPOT_FRAMES : COIN_FRAMES;
        createAnimation({
            "scene": scene,
            "logicalAnimationKey": getCoinAnimation(amount),
            "phaserAnimationKey": getCoinAnimation(amount),
            "textureKey": COINS_ATLAS,
            "framePrefix": `coin${amount}/`,
            "frames": Array.from({ length: frames }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 24,
            "repeat": 0
        });
    }

    for(const sprite of [digging.coin, digging.jackpot]) {
        sprite.setDepth(COIN_DEPTH);
        sprite.on("animationcomplete", () => sprite.setVisible(false));
    }
}

export function updateCoinDigging(scene, delta) {
    const digging = scene.digging;
    if(digging == null) {
        return;
    }

    if(scene.movementManager.isMoving(scene.client) || !isDigging(scene.client, digging)) {
        digging.time = 0;
        return;
    }

    digging.time += delta;
    if(digging.time < DIG_INTERVAL) {
        return;
    }

    digging.time = 0;
    dig(scene.client, digging);
}

export function showDugCoins(scene, amount) {
    const digging = scene?.digging;
    if(digging?.lastSpot == null) {
        return;
    }

    const isJackpot = amount >= JACKPOT;
    const sprite = isJackpot ? digging.jackpot : digging.coin;
    const [offsetX, offsetY] = isJackpot ? [-36, -138] : [-2, -52];

    digging.coin.visible = false;
    digging.jackpot.visible = false;
    sprite.setPosition(digging.lastSpot.x + offsetX, digging.lastSpot.y + offsetY);
    sprite.visible = true;
    sprite.play(getCoinAnimation(amount));
}

function getCoinAnimation(amount) {
    return `dig_coin_${amount}`;
}

function isDigging(client, digging) {
    const { head, hand } = client.getItems();
    if(Number(hand) !== SNOW_SHOVEL && !HARD_HATS.includes(Number(head))) {
        return false;
    }

    return digging.isDancing(client)
        && digging.area.getBounds().contains(client.getX(), client.getY())
        && findSpecialMove(digging.moves, client.getItems()) != null;
}

function dig(client, digging) {
    digging.digsInSpot = isOnSpot(client, digging.lastSpot) ? digging.digsInSpot + 1 : 0;
    if(digging.digsInSpot >= MAX_DIGS_IN_ONE_SPOT) {
        return;
    }

    digging.lastSpot = { x: client.getX(), y: client.getY() };
    digging.sendDig();
}

function isOnSpot(client, spot) {
    if(spot == null) {
        return false;
    }

    const distanceX = Math.abs(spot.x - client.getX());
    const distanceY = spot.y - client.getY();

    return distanceX <= PENGUIN_HALF_WIDTH && distanceY >= -PENGUIN_HEIGHT && distanceY <= PENGUIN_FEET;
}
