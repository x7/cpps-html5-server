import { updateHelperArrow } from "./aquagrabberArrow.js";
import { carryPart, useClaw } from "./aquagrabberClaw.js";
import { checkTile, clawDetectBig, subDetectBig } from "./aquagrabberCrash.js";
import { HALF_SCREEN_X, HALF_SCREEN_Y, hazardTileHitsSub, setupMaps, updateMaps } from "./aquagrabberMap.js";
import { countCoins, evacuateSub, parts, updateShipParts } from "./aquagrabberParts.js";
import { pinkPuffleTick, setupPuffle, startCrumbs } from "./aquagrabberPuffle.js";
import { keepInMap, moveSub, steer, updatePilot } from "./aquagrabberSub.js";
import { STAMPS } from "./aquagrabberStamps.js";

const EMITTERS = ["emitR_up", "emitL_up", "emitR_down", "emitL_down"];

export function setEmitters(sub, shown) {
    for(const name of EMITTERS) {
        const emitter = sub.child(name);
        if(shown.includes(name)) {
            emitter.gotoAndStop("show");
            continue;
        }

        if(emitter != null) {
            emitter.vars.bubbleEffect = false;
        }
    }
}

export function showHud(root) {
    const hud = root.child("hudbar");
    hud.gotoAndStop("show");
    const art = hud.child("art");
    if(art != null) {
        art.vars.wait = 120;
    }
}

export function startGameplay(scene, root) {
    root.stop();
    const game = root.vars;
    const world = root.child("mc");
    game.easyMode = true;

    const sub = world.attach("sub", "sub", 4);
    sub.setX(game.playerx);
    sub?.setY(game.playery);
    world.x = 380 - sub.x;
    world.y = 240 - sub.y;

    Object.assign(game, {
        currentX2: undefined,
        currentY2: undefined,
        lastx: 0,
        lasty: 0,
        refreshTiles: true,
        depthLocked: false,
        disableExit: false,
        mainTreasureFound: false,
        pickupSmall: false,
        speedBoost: 1.5,
        subAlive: true,
        treasure: 0,
        evacuate: false,
        bubbleN: 0,
        tinyBubbleN: 0,
        tinyBubbleCount: 4,
        flood: 1,
        streng: 0.2,
        speed: 0,
        speedX: 0,
        speedY: 0,
        subMotionX: 0,
        subMotionY: 0,
        armGround: sub.child("arm.arm").y,
        clawOpen: false,
        armY: 0,
        mouthOpen: false,
        pickup: false,
        subgravity: 0,
        gravity: 0,
        steerDirection: "none",
        wallspin: 0,
        atsurface: false,
        soundAllowed: true,
        thread: 0,
        cameraLocked: false,
        mcMotionX: 0,
        mcMotionY: 0,
        playerInvincible: false
    });
    game.armYLimit = game.armGround + 100;

    if(game.hasPuffle) {
        startCrumbs(game);
        game.detectAchievement(STAMPS.aquaPuffle);
    }

    const mode = game[`l${game.levelNum}challengeMode`];
    game.compressed = mode == 5;
    if(mode == 4) {
        const alarm = root.attach("alarm", "alarmClock", 201);
        alarm.x = 760;
        alarm.y = 480;
    }

    setupMaps(game, world);
    updateMaps(game, world, sub.x - HALF_SCREEN_X, sub.y - HALF_SCREEN_Y);
    changeDepth(root, game, world);
    if(game.hasPuffle) {
        setupPuffle(game, world);
    }

    root.onEnterFrame = () => engineTick(scene, root);
}

function changeDepth(root, game, world) {
    const top = world.y >= -160 ? 0 : world.y;
    const frame = Math.trunc(Math.abs(top / 480) * game.depthFactor) + 1;
    const background = root.child("bg_mc");
    if(background != null && background.frame != frame) {
        background.gotoAndStop(frame);
    }
}

function engineTick(scene, root) {
    const { g: game, mc: world, sub } = parts(root);
    if(sub == null) {
        return;
    }

    const thread = game.thread;
    game.atsurface = false;
    if(needsRefresh(game, world)) {
        game.refreshTiles = true;
    }

    updateMaps(game, world, sub.x - HALF_SCREEN_X, sub.y - HALF_SCREEN_Y);
    game.refreshTiles = false;
    if(thread == 3 || thread == 0) {
        slowUpdate(root, game, world);
    }

    checkTile(scene, game, world, sub);
    if(thread > 0 && hazardTileHitsSub(world, sub)) {
        subDetectBig(scene, game, world, sub);
    }

    if(game.mouthOpen) {
        clawDetectBig(game, world, sub);
    }

    keepInMap(game, sub, thread);
    updatePilot(game, world, sub);
    if(game.subAlive) {
        steer(scene, game, sub);
        useClaw(scene, root, game, world, sub);
    }

    moveSub(game, sub);
    carryPart(game, world, sub);
    if(game.evacuate) {
        evacuateSub(scene, root, game, world, sub);
    }

    updateShipParts(scene, root, game, world, sub);
    if(game.hasPuffle) {
        pinkPuffleTick(game, world, sub);
    }

    countCoins(root, game);
    game.thread++;
    if(game.thread > 5) {
        game.thread = 1;
    }

    tickAlarm(root, game);
    updateHelperArrow(game, world, sub);
}

function needsRefresh(game, world) {
    if(Math.abs(world.x - game.lastx) > 2) {
        game.lastx = world.x;
        return true;
    }

    if(Math.abs(world.y - game.lasty) > 2) {
        game.lasty = world.y;
        return true;
    }

    return false;
}

function slowUpdate(root, game, world) {
    if(game.depthLocked == false) {
        changeDepth(root, game, world);
    }

    const mouseY = root.movie.mouse.y;
    if(mouseY >= 50) {
        return;
    }

    game.lastMouseY = game.currentMouseY;
    game.currentMouseY = mouseY;
    if(game.currentMouseY != game.lastMouseY) {
        showHud(root);
    }
}

function tickAlarm(root, game) {
    if(game.completeC4 <= 0) {
        return;
    }

    game.completeC4--;
    if(game[`l${game.levelNum}challengeMode`] == 4) {
        root.child("alarmClock.art")?.gotoAndStop(Math.round(100 * (game.completeC4 / game.timeLimit)));
    }
}
