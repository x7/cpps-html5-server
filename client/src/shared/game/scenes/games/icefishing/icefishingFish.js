import { earnStamp } from "../../../minigames/gameStamps.js";
import { playSound } from "../movie/movieGameHelper.js";
import { getLocaleText, hitTest } from "../movie/moviePlayer.js";
import { catchFish, fleeFromHook, hookMove, lineCut } from "./icefishingHook.js";
import { STAMPS, distance, fillText, find, mouseY, setText } from "./icefishingGame.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

export function hazardHit(scene) {
    const level = scene.gameState.level;
    if(level > 0) {
        fishHit(scene, "fish", 8, 5);
        kickerHit(scene);
        fishHit(scene, "grayfish", 4, 7);
    }

    if(level > 1) {
        jfishHit(scene);
        oneupHit(scene);
    }

    if(level > 2) {
        sharkHit(scene);
    }
}

function fishHit(scene, prefix, count, hookFrame) {
    const hook = find(scene, "hook");
    if(hook.frame >= 5) {
        return;
    }

    const hotspot = hook.child("hotspot");
    for(let i = 1; i <= count; i++) {
        const fish = find(scene, prefix + i);
        if(fish?.frame > 1 && hitTest(fish.child("obj.hotspot"), hotspot)) {
            fish.gotoAndStop(1);
            hook.gotoAndStop(hookFrame);
            scene.gameState.hookEmpty = false;
            playSound(scene, "chomp");
        }
    }
}

function kickerHit(scene) {
    kickOff(scene, "kickerLeft", false);
    kickOff(scene, "kickerRight", true);
}

function kickOff(scene, name, isRight) {
    const state = scene.gameState;
    const hook = find(scene, "hook");
    if(!hitTest(find(scene, `${name}.obj.hotspot`), hook.child("hotspot"))) {
        return;
    }

    const frame = hook.frame;
    if(frame === 5 || frame === 7) {
        hook.gotoAndStop(1);
        fleeByFrame(scene, frame);
    }

    if(frame === 5 || (frame === 7 && !isRight)) {
        hookMove(scene);
        state.hookEmpty = true;
    }

    if(isRight) {
        hookMove(scene);
        state.hookEmpty = true;
    }
}

function fleeByFrame(scene, frame) {
    if(frame === 5) {
        fishFlees(scene);
        return;
    }

    grayfishFlees(scene);
}

function jfishHit(scene) {
    const state = scene.gameState;
    const hook = find(scene, "hook");
    if(hook.isHit !== false) {
        return;
    }

    const hotspot = hook?.child("hotspot");
    const line = find(scene, "line");
    for(let i = 1; i <= 2; i++) {
        const jelly = find(scene, `jfish${i}`)?.child("obj.hotspot");
        if(find(scene, `jfish${i}`).frame > 1 && (hitTest(jelly, hotspot) || hitTest(jelly, line))) {
            shock(scene, hook, line);
            state.jellyFishHitCount++;
        }
    }
}

function shock(scene, hook, line) {
    hook.isHit = true;
    fleeFromHook(scene, hook);
    hook?.gotoAndStop(6);
    line?.gotoAndStop(2);
    find(scene, "penguin")?.gotoAndStop("electro");
}

export function sharkDistance(scene, name) {
    const shark = find(scene, name);
    const hook = find(scene, "hook");
    const gap = distance(shark.matrix[4], shark.matrix[5], hook.matrix[4], hook.matrix[5]);
    if(gap < 150 && !scene.gameState.lineisCut) {
        shark?.gotoAndStop(2);
        return;
    }

    shark?.gotoAndStop(1);
}

function sharkHit(scene) {
    const hook = find(scene, "hook");
    if(hook.isHit !== false) {
        return;
    }

    for(const name of ["sharkLeft", "sharkRight"]) {
        const shark = find(scene, name);
        if(!hitTest(shark?.child("hotspot"), hook?.child("hotspot"))) {
            continue;
        }

        if(!scene.gameState.hookEmpty) {
            feedTheShark(scene);
        }

        lineCut(scene, shark);
    }
}

function feedTheShark(scene) {
    scene.gameState.consecutiveFishCaught = 0;
    earnStamp(STAMPS.snackAttack);
    playSound(scene, "shark");
}

export function crabHit(scene) {
    if(find(scene, "hook").isHit !== false) {
        return;
    }

    for(const name of ["crab1", "crab2"]) {
        const crab = find(scene, name);
        if(hitTest(crab?.child("hotspot"), find(scene, "line"))) {
            scene.gameState.linesCutByCrab++;
            lineCut(scene, crab);
        }
    }
}

function oneupHit(scene) {
    const state = scene.gameState;
    const oneup = find(scene, "oneup");
    const hook = find(scene, "hook");
    let alpha = Math.round(oneup.alpha * 100);
    if(hitTest(oneup?.child("obj.hotspot"), hook?.child("hotspot")) && alpha === 100 && hook.frame < 50) {
        alpha -= 10;
        state.lives++;
        setText(find(scene, "lives_mc"), "lives", String(state.lives));
        showOneupText(scene);
        playSound(scene, "ding");
    }

    if(alpha < 100) {
        alpha -= 10;
    }

    if(alpha < 10) {
        oneup?.gotoAndStop(1);
        alpha = 100;
    }

    oneup.alpha = alpha / 100;
}

function showOneupText(scene) {
    const oneupText = find(scene, "oneupText");
    setText(oneupText, "mc.label", getLocaleText("ingame_1UP"));
    oneupText?.setX(367);
    oneupText?.setY(330);
    oneupText?.play();
}

export function bigFishHit(scene) {
    const bigFish = find(scene, "bigFish");
    const bigFishBody = bigFish?.child("obj");
    const hotspot = find(scene, "hook.hotspot");
    if(bigFish.frame < 165) {
        bigFishBody?.gotoAndStop(hitTest(bigFishBody?.child("disthotspot"), hotspot) ? 2 : 1);
    }

    if(hitTest(bigFishBody?.child("hotspot"), hotspot)) {
        scene.gameState.isBigFishCaught = true;
        scene.gameState.engine?.nextFrame();
    }
}

function addFish(scene, color) {
    const state = scene.gameState;
    const icebox = find(scene, "icebox");
    const full = state.currentFish === [6, 8, 6, 16, 18][state.iceboxArrayPos];
    state.currentFish = full ? 1 : state.currentFish + 1;
    if(full) {
        state.iceboxArrayPos++;
        icebox.nextFrame();
    }

    const block = icebox.child(`fishblock${state.iceboxArrayPos}`);
    block.nextFrame();
    if(color === "gray") {
        block.child(`fish${state.currentFish}`)?.gotoAndStop(2);
        state.grayFishTotal++;
        trackEarned("grayFish", 8);

        return;
    }

    state.orangeFishTotal++;
    trackEarned("fish", 4);
}

function earnCatchStamps({ consecutiveFishCaught, greyFishCaught }) {
    if(greyFishCaught === 15) {
        earnStamp(STAMPS.grayGoodies);
    }

    if(consecutiveFishCaught === 15) {
        earnStamp(STAMPS.fishtastic);
    }

    if(consecutiveFishCaught === 45) {
        earnStamp(STAMPS.afishionado);
    }
}

export function fishDrop(scene) {
    const state = scene.gameState;
    const hook = find(scene, "hook");
    const colors = { 5: "orange", 7: "gray" };
    const color = colors[hook.frame];
    if(color == null) {
        return;
    }

    const frame = hook.frame;
    state.hookEmpty = true;
    if(mouseY(scene) > state.icepoint) {
        hook.gotoAndStop(1);
        fleeByFrame(scene, frame);

        return;
    }

    state.consecutiveFishCaught++;
    if(color === "gray") {
        state.greyFishCaught++;
    }

    earnCatchStamps(state);

    hook.gotoAndStop(2);
    addFish(scene, color);
    catchFish(scene);

    const icebox = find(scene, "icebox");
    setText(icebox, "fishNum", String(state.fishCaught));
    setText(icebox, "fish", fillText(state.fishCaught === 1 ? "ingame_fish" : "ingame_fishies", [""]) + " ");
    playSound(scene, "fishicebox");
}

export function fishFlees(scene) {
    showFlee(scene, "fishflee");
}

export function grayfishFlees(scene) {
    showFlee(scene, "grayfishflee");
}

function showFlee(scene, name) {
    const flee = find(scene, name);
    const hook = find(scene, "hook");
    scene.gameState.consecutiveFishCaught = 0;
    playSound(scene, "fishfleesound");
    flee?.setX(hook.matrix[4]);
    flee?.setY(hook.matrix[5]);
    flee?.gotoAndPlay(2);
}
