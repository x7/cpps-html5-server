import { uiData } from "./icefishingData.js";
import { createMovie, createMovieView, getChild, getMouse, gotoAndPlay, gotoAndStop, hitTest, loadClip, nextFrame, play, renderMovie, setX, setY, setYScale, stop, tickMovie } from "./icefishingMovie.js";
import { getText, getTextReplaced, playSound } from "./icefishingHelper.js";

const OBJECTS = ["fish1", "fish2", "fish3", "fish4", "fish5", "fish6", "fish7", "fish8", "oneup", "jfish1", "jfish2", "finLeft", "finRight", "crab1", "crab2", "kickerLeft", "kickerRight", "grayfish1", "grayfish2", "grayfish3", "grayfish4"];

export function resetGameState(scene) {
    scene.gameState = {
        engine: null,
        startTime: performance.now(),
        grayFishMode: false,
        gameRunning: undefined,
        levelBlock: undefined,
        fishCaught: undefined,
        finished: false
    };
}

export function startMovie(scene, parent) {
    const scripts = {
        frames: createFrameScripts(scene),
        clipEvents: createClipEvents(scene),
        buttons: createButtonActions(scene),
        playSound: (name) => {
            playSound(scene, name, 1);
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

function getTimer(scene) {
    return performance.now() - scene.gameState.startTime;
}

function find(scene, path) {
    return getChild(scene.gameState.engine, path);
}

function mouseY(scene) {
    return getMouse(scene.gameState.engine).y;
}

function hide(clip, path) {
    const target = getChild(clip, path);
    if(target != null) {
        target.visible = false;
    }
}

function setText(clip, path, text) {
    const target = getChild(clip, path);
    if(target != null) {
        target.text = text;
    }
}

function yOffset(amount) {
    return Math.random() * amount;
}

function distance(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
}

// frames

function frame1(scene, clip) {
    const state = scene.gameState;
    state.engine = clip;
    state.grayFishMode = scene.hasGrayRod();
    state.orangeFishTotal = 0;
    state.grayFishTotal = 0;
    stop(clip);
    gotoAndStop(clip, 2);
}

function frame2(scene, clip) {
    stop(clip);
    loadClip(getChild(clip, "start_screen.logo_title"), uiData.loads.logo_title);
}

function frame33(scene) {
    loadClip(find(scene, "oneup.obj.canOWorms"), uiData.loads.canOWorms);
}

function frame38(scene, clip) {
    const state = scene.gameState;
    const rules = uiData.rules;
    stop(clip);
    Object.assign(state, {
        isBigFishCaught: false,
        consecutiveFishCaught: 0,
        hasLostLife: false,
        gameRunning: true,
        icepoint: rules.icepoint,
        hookEmpty: true,
        hookPrevPos: mouseY(scene),
        hookCurrPos: mouseY(scene),
        hookisFalling: false,
        lives: rules.lives,
        level: 1,
        levelBlock: false,
        fishCaught: 0,
        sharkActive: false,
        crabActive: false,
        kickerLeftMove: false,
        kickerRightMove: false,
        lineisCut: false,
        timer: getTimer(scene),
        speedTimer: getTimer(scene),
        speed: rules.speed,
        lineExtra: state.grayFishMode ? rules.grayLineExtra : 0,
        linesCutByCrab: 0,
        iceboxArrayPos: 0,
        currentFish: 0,
        greyFishCaught: 0,
        jellyFishHitCount: 0,
        sharkLeftMove: false,
        sharkRightMove: false,
        groups: undefined
    });

    find(scene, "puffle").visible = false;
    const hook = find(scene, "hook");
    hook.isHit = false;
    hook.onEnterFrame = () => {
        updateHook(scene);
    };

    hook.onMouseDown = () => {
        fishDrop(scene);
        getWorm(scene, 0);
    };
}

// TODO: stamps (snack attack, shock king, fishtastic, worm win, crab cuts...) are not tracked
function frame39(scene, clip) {
    stop(clip);
}

// main loop

function engineLoop(scene) {
    const state = scene.gameState;
    const rules = uiData.rules;
    if(state.fishCaught < rules.maxFish && state.levelBlock === false && state.gameRunning === true) {
        gameSpeed(scene);
    }

    for(const tip of rules.levelTips) {
        endOfLevel(scene, tip.level, tip.fish, getText(tip.tip));
    }

    const bigFish = find(scene, "bigFish");
    if(state.fishCaught === rules.maxFish && bigFish != null && bigFish.frame === 1) {
        play(find(scene, "bigFishApproach"));
    }
}

function endOfLevel(scene, level, numberOfFish, tip) {
    const state = scene.gameState;
    if(state.fishCaught !== numberOfFish || state.level !== level) {
        return;
    }

    const puffle = find(scene, "puffle");
    play(puffle);
    puffle.visible = true;
    setText(puffle, "obj.levelTip", tip);
    state.levelBlock = true;
}

function levelUp(scene) {
    const state = scene.gameState;
    state.level++;
    state.speed -= uiData.rules.speedStep;
    state.levelBlock = false;
    find(scene, "puffle").visible = false;
}

function gameSpeed(scene) {
    const state = scene.gameState;
    state.speedTimer = getTimer(scene);
    if(state.speedTimer - state.timer >= state.speed) {
        state.timer = state.speedTimer;
        groupChoose(scene);
    }

    groupPlay(scene);
}

function groupChoose(scene) {
    const state = scene.gameState;
    const range = uiData.rules.levelGroups[state.level];
    if(range == null) {
        return;
    }

    state.groups = Math.floor(Math.random() * range.spread + range.base);
}

function groupPlay(scene) {
    const group = uiData.groups[scene.gameState.groups];
    if(group == null) {
        return;
    }

    for(const [stopwatch, item] of group) {
        objChoose(scene, stopwatch, item);
    }
}

function objChoose(scene, stopwatch, item) {
    const state = scene.gameState;
    const elapsed = state.speedTimer - state.timer;
    if(elapsed < stopwatch || elapsed > stopwatch + uiData.rules.chooseWindow) {
        return;
    }

    if(item === 15 || item === 16) {
        launchKicker(scene, item === 15 ? "Left" : "Right");
        return;
    }

    if(canLaunch(state, item)) {
        play(find(scene, OBJECTS[item]));
    }
}

function canLaunch(state, item) {
    if(item === 8) {
        return state.lives < uiData.rules.lives;
    }

    if(item === 11 || item === 12) {
        return !state.sharkActive;
    }

    if(item === 13 || item === 14) {
        return !state.crabActive;
    }

    if(item >= 17) {
        return state.fishCaught < uiData.rules.grayFishLimit && state.grayFishMode;
    }

    return true;
}

function launchKicker(scene, side) {
    const state = scene.gameState;
    if(state[`kicker${side}Move`]) {
        return;
    }

    const kicker = find(scene, `kicker${side}`);
    const range = uiData.rules.kickerY;
    gotoAndStop(getChild(kicker, "obj"), Math.round(Math.random() + 1));
    setY(kicker, Math.random() * range.spread + range.base);
    state[`kicker${side}Move`] = true;
}

function catchFish(scene) {
    scene.gameState.fishCaught++;
}

// hook

function updateHook(scene) {
    hookMove(scene);
    if(find(scene, "hook").matrix[5] > uiData.rules.hookActive) {
        hazardHit(scene);
    }
}

function hookMove(scene) {
    const state = scene.gameState;
    const hook = find(scene, "hook");
    const line = find(scene, "line");
    const bottom = uiData.rules.hookBottom;
    const mouse = mouseY(scene);
    const top = line.matrix[5] + state.lineExtra;
    setY(hook, Math.min(Math.max(mouse, top), bottom));

    if(!state.hookEmpty || hook.isHit !== false) {
        return;
    }

    state.hookCurrPos = mouse;
    if(mouse <= state.icepoint) {
        gotoAndStop(hook, 2);
        return;
    }

    gotoAndStop(hook, getHookFrame(state));
    state.hookPrevPos = mouse;
}

function getHookFrame(state) {
    if(state.hookCurrPos < state.hookPrevPos) {
        return 4;
    }

    if(state.hookCurrPos > state.hookPrevPos) {
        return 3;
    }

    return 1;
}

function lineScale(scene) {
    const state = scene.gameState;
    const line = find(scene, "line");
    const mouse = mouseY(scene);
    const bottom = uiData.rules.hookBottom;
    const lineY = line.matrix[5];
    if(lineY < mouse && mouse < bottom) {
        if(state.lineisCut === false || (state.lineisCut === true && mouse < state.cutPoint + lineY)) {
            setYScale(line, mouse - lineY);
        }

        return;
    }

    if(mouse >= bottom && !state.lineisCut) {
        setYScale(line, bottom - lineY);
        return;
    }

    if(lineY > mouse && !state.lineisCut) {
        setYScale(line, 0);
    }
}

function lineCut(scene, collider) {
    const state = scene.gameState;
    const hook = find(scene, "hook");
    const line = find(scene, "line");
    if(collider.name === "crab1" || collider.name === "crab2") {
        fleeFromHook(scene, hook);
    }

    state.hookisFalling = true;
    const hookFall = find(scene, "hookFall");
    setX(hookFall, hook.matrix[4]);
    setY(getChild(hookFall, "mask"), collider.matrix[5] - mouseY(scene));

    state.lineisCut = true;
    hook.isHit = true;
    hook.visible = false;
    gotoAndStop(hook, "empty");
    setYScale(line, collider.matrix[5] - line.matrix[5]);
    state.cutPoint = collider.matrix[5] - line.matrix[5];
}

function fleeFromHook(scene, hook) {
    if(hook.frame === 5) {
        fishFlees(scene);
    }

    if(hook.frame === 7) {
        grayfishFlees(scene);
    }
}

function lineMask(scene) {
    const state = scene.gameState;
    const hookFall = find(scene, "hookFall");
    if(state.lineisCut === false && state.hookisFalling === false) {
        setY(hookFall, mouseY(scene));
        return;
    }

    if(state.lineisCut === true && hookFall.matrix[5] < uiData.rules.hookFallBottom) {
        gotoAndStop(hookFall, 2);
        setY(hookFall, hookFall.matrix[5] + uiData.rules.hookFallSpeed);

        return;
    }

    if(state.lineisCut === undefined) {
        return;
    }

    gotoAndStop(hookFall, 1);
    setX(hookFall, uiData.rules.hookFallHome);
    state.hookisFalling = false;
}

// hits

function hazardHit(scene) {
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

    const hotspot = getChild(hook, "hotspot");
    for(let i = 1; i <= count; i++) {
        const fish = find(scene, prefix + i);
        if(fish.frame > 1 && hitTest(getChild(fish, "obj.hotspot"), hotspot)) {
            gotoAndStop(fish, 1);
            gotoAndStop(hook, hookFrame);
            scene.gameState.hookEmpty = false;
            playSound(scene, "chomp", 1);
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
    if(!hitTest(find(scene, `${name}.obj.hotspot`), getChild(hook, "hotspot"))) {
        return;
    }

    const frame = hook.frame;
    if(frame === 5 || frame === 7) {
        gotoAndStop(hook, 1);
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

    const hotspot = getChild(hook, "hotspot");
    const line = find(scene, "line");
    for(let i = 1; i <= 2; i++) {
        const jelly = getChild(find(scene, `jfish${i}`), "obj.hotspot");
        if(find(scene, `jfish${i}`).frame > 1 && (hitTest(jelly, hotspot) || hitTest(jelly, line))) {
            shock(scene, hook, line);
            state.jellyFishHitCount++;
        }
    }
}

function shock(scene, hook, line) {
    hook.isHit = true;
    fleeFromHook(scene, hook);
    gotoAndStop(hook, 6);
    gotoAndStop(line, 2);
    gotoAndStop(find(scene, "penguin"), "electro");
}

function sharkDist(scene, name) {
    const shark = find(scene, name);
    const hook = find(scene, "hook");
    const gap = distance(shark.matrix[4], shark.matrix[5], hook.matrix[4], hook.matrix[5]);
    if(gap < uiData.rules.sharkRange && !scene.gameState.lineisCut) {
        gotoAndStop(shark, 2);
        return;
    }

    gotoAndStop(shark, 1);
}

function sharkHit(scene) {
    const hook = find(scene, "hook");
    if(hook.isHit !== false) {
        return;
    }

    for(const name of ["sharkLeft", "sharkRight"]) {
        const shark = find(scene, name);
        if(!hitTest(getChild(shark, "hotspot"), getChild(hook, "hotspot"))) {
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
    playSound(scene, "shark", 1);
}

function crabHit(scene) {
    if(find(scene, "hook").isHit !== false) {
        return;
    }

    for(const name of ["crab1", "crab2"]) {
        const crab = find(scene, name);
        if(hitTest(getChild(crab, "hotspot"), find(scene, "line"))) {
            scene.gameState.linesCutByCrab++;
            lineCut(scene, crab);
        }
    }
}

function oneupHit(scene) {
    const state = scene.gameState;
    const oneup = find(scene, "oneup");
    const hook = find(scene, "hook");
    const fade = uiData.rules.oneupFade;
    let alpha = Math.round(oneup.alpha * 100);
    if(hitTest(getChild(oneup, "obj.hotspot"), getChild(hook, "hotspot")) && alpha === 100 && hook.frame < 50) {
        alpha -= fade;
        state.lives++;
        setText(find(scene, "lives_mc"), "lives", String(state.lives));
        showOneupText(scene);
        playSound(scene, "ding", 1);
    }

    if(alpha < 100) {
        alpha -= fade;
    }

    if(alpha < fade) {
        gotoAndStop(oneup, 1);
        alpha = 100;
    }

    oneup.alpha = alpha / 100;
}

function showOneupText(scene) {
    const oneupText = find(scene, "oneupText");
    const position = uiData.rules.oneupText;
    setText(oneupText, "mc.label", getText("ingame_1UP"));
    setX(oneupText, position.x);
    setY(oneupText, position.y);
    play(oneupText);
}

function bigFishHit(scene) {
    const bigFish = find(scene, "bigFish");
    const bigFishBody = getChild(bigFish, "obj");
    const hotspot = find(scene, "hook.hotspot");
    if(bigFish.frame < 165) {
        gotoAndStop(bigFishBody, hitTest(getChild(bigFishBody, "disthotspot"), hotspot) ? 2 : 1);
    }

    if(hitTest(getChild(bigFishBody, "hotspot"), hotspot)) {
        scene.gameState.isBigFishCaught = true;
        nextFrame(scene.gameState.engine);
    }
}

// catching

function addFish(scene, color) {
    const state = scene.gameState;
    const icebox = find(scene, "icebox");
    const full = state.currentFish === uiData.rules.iceboxSteps[state.iceboxArrayPos];
    state.currentFish = full ? 1 : state.currentFish + 1;
    if(full) {
        state.iceboxArrayPos++;
        nextFrame(icebox);
    }

    const block = getChild(icebox, `fishblock${state.iceboxArrayPos}`);
    nextFrame(block);
    if(color === "gray") {
        gotoAndStop(getChild(block, `fish${state.currentFish}`), 2);
        state.grayFishTotal++;

        return;
    }

    state.orangeFishTotal++;
}

function fishDrop(scene) {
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
        gotoAndStop(hook, 1);
        fleeByFrame(scene, frame);

        return;
    }

    state.consecutiveFishCaught++;
    if(color === "gray") {
        state.greyFishCaught++;
    }

    gotoAndStop(hook, 2);
    addFish(scene, color);
    catchFish(scene);

    const icebox = find(scene, "icebox");
    setText(icebox, "fishNum", String(state.fishCaught));
    setText(icebox, "fish", getTextReplaced(state.fishCaught === 1 ? "ingame_fish" : "ingame_fishies", [""]) + " ");
    playSound(scene, "fishicebox", 1);
}

function fishFlees(scene) {
    showFlee(scene, "fishflee");
}

function grayfishFlees(scene) {
    showFlee(scene, "grayfishflee");
}

function showFlee(scene, name) {
    const flee = find(scene, name);
    const hook = find(scene, "hook");
    scene.gameState.consecutiveFishCaught = 0;
    playSound(scene, "fishfleesound", 1);
    setX(flee, hook.matrix[4]);
    setY(flee, hook.matrix[5]);
    gotoAndPlay(flee, 2);
}

// worms and lives

function needWorm(scene) {
    gotoAndStop(find(scene, "prompt"), 2);
}

function getWorm(scene, extra) {
    const state = scene.gameState;
    const prompt = find(scene, "prompt");
    if(state.lives <= 0 || prompt.frame !== 2 || mouseY(scene) > state.icepoint + extra) {
        return;
    }

    const hook = find(scene, "hook");
    gotoAndStop(hook, 2);
    gotoAndStop(prompt, 1);
    hook.visible = true;
    hook.isHit = false;
    state.hookEmpty = true;
    loseLife(scene);
    state.lineisCut = false;
}

function loseLife(scene) {
    const state = scene.gameState;
    const hook = find(scene, "hook");
    hook.isHit = false;
    state.hasLostLife = true;
    state.lives--;
    setText(find(scene, "lives_mc"), "lives", String(state.lives));
    hook.visible = true;
}

function hookEmptied(scene) {
    if(scene.gameState.lives === 0) {
        gameOver(scene);
        return;
    }

    needWorm(scene);
}

function gameOver(scene) {
    const state = scene.gameState;
    state.gameRunning = false;
    find(scene, "hook").visible = false;

    const gameOverClip = find(scene, "gameOver_mc");
    gameOverClip.visible = true;
    if(state.grayFishMode) {
        gotoAndStop(gameOverClip, 2);
        setText(gameOverClip, "fishNum", getGrayScore(state));

        return;
    }

    setText(gameOverClip, "fishNum", getTextReplaced("ui_fishcaught", [String(state.fishCaught)]));
}

function getGrayScore(state) {
    const coins = uiData.rules.coins;
    const orange = getTextReplaced("ingame_yellowfishscore", [String(state.orangeFishTotal), String(state.orangeFishTotal * coins.orange)]);
    const gray = getTextReplaced("ingame_grayfishscore", [String(state.grayFishTotal), String(state.grayFishTotal * coins.gray)]);

    return `${orange}\n${gray}`;
}

function getBigFishScore(state) {
    const coins = uiData.rules.coins;
    const bonus = getText("ingame_bigfishscore");
    if(!state.grayFishMode) {
        const fish = getTextReplaced("ingame_yellowfishscore", [String(state.fishCaught), String(state.fishCaught * coins.orange)]);
        const total = getTextReplaced("ingame_totalcoins", [String(state.fishCaught * coins.orange + coins.bigFish)]);

        return `${fish}\n${bonus}\n${total}`;
    }

    const total = state.orangeFishTotal * coins.orange + state.grayFishTotal * coins.gray + coins.bigFish;

    return `${getGrayScore(state)}\n${bonus}\n${getTextReplaced("ingame_totalcoins", [String(total)])}`;
}

function finishGame(scene, bonus = 0) {
    const state = scene.gameState;
    if(state.finished) {
        return;
    }

    state.finished = true;
    const coins = uiData.rules.coins;
    scene.sendGameOver((state.orangeFishTotal ?? 0) * coins.orange + (state.grayFishTotal ?? 0) * coins.gray + bonus);
}

function exitGame(scene) {
    finishGame(scene);
    scene.gameState.gameRunning = false;
}

// timeline scripts

function stopObject(clip) {
    stop(clip);
    stop(getChild(clip, "obj"));
}

function stopHidingHotspot(clip) {
    stop(clip);
    hide(clip, "hotspot");
}

function resetToStart(clip) {
    gotoAndStop(clip.parent, 1);
}

function resetFlee(clip) {
    gotoAndStop(clip, 1);
    setX(clip, uiData.rules.hookFallHome);
}

function setCollectLabel(clip) {
    if(clip.localisedText != null) {
        setText(clip, "label", clip.localisedText);
    }

    stop(clip);
}

function setupWindow(clip, title) {
    setText(clip, "gameOver", title);
    setText(clip, "collectCoins.label", getText("ingame_collectcoins"));
    getChild(clip, "collectCoins").localisedText = getText("ingame_collectcoins");
    stop(clip);
}

function hideBigFishSpots(clip) {
    stopHidingHotspot(clip);
    hide(clip, "disthotspot");
}

function startJelly(clip) {
    setY(clip, 250 + yOffset(200));
    play(getChild(clip, "obj"));
}

function parkOneupText(clip) {
    setX(clip, 1000);
    setY(clip, 100);
}

function markSharkActive(scene) {
    scene.gameState.sharkActive = true;
}

function finishPuffle(scene, clip) {
    levelUp(scene);
    gotoAndStop(clip, 1);
}

function hideGameOver(clip) {
    clip.visible = false;
}

function releaseShark(scene, side) {
    const shark = find(scene, `shark${side}`);
    setY(shark, 300 + yOffset(100));
    scene.gameState[`shark${side}Move`] = true;
}

function setupStartScreen(scene, clip) {
    setText(clip, "play_txt", getText("title_play").toUpperCase());
    setText(clip, "instructions_txt", getText("title_instructions").toUpperCase());
    getChild(clip, "play_btn").onRelease = () => {
        play(clip.parent);
    };

    getChild(clip, "btn_instructions").onRelease = () => {
        gotoAndStop(clip, 2);
    };

    getChild(clip, "btn_exit").onRelease = () => {
        exitGame(scene);
    };

    stop(clip);
}

function setupInstructionsPage(clip) {
    stop(clip);
    setText(clip, "play_txt", getText("title_play").toUpperCase());
    getChild(clip, "btn_play").onRelease = () => {
        play(clip.parent);
    };
}

function setupInstructions(clip) {
    const titles = { move_txt: "move_title", catch_txt: "catch_title", hints_txt: "hints_title", danger_txt: "danger_title" };
    for(const [name, id] of Object.entries(titles)) {
        setText(clip, name, getText(id).toUpperCase());
    }

    const texts = {
        help_raise: "help_raise",
        help_bucket: "help_bucket",
        fluffy_txt: "fluffy_instructions_screen",
        mullet_txt: "mullet_instructions_screen",
        worms_txt: "worms_instructions_screen",
        four_coins_txt: "four_coins",
        one_hundred_txt: "one_hundred_coins",
        one_life: "one_life",
        "ice_box.fish": "fish_txt",
        "ice_box2.fish": "fish_txt"
    };

    for(const [name, id] of Object.entries(texts)) {
        setText(clip, name, getText(id));
    }
}

function setupIcebox(clip) {
    setText(clip, "fishNum", "0");
    setText(clip, "fish", getTextReplaced("ingame_fishies", [""]) + " ");
    stop(clip);
}

function createFrameScripts(scene) {
    const playObject = (index) => {
        return () => {
            play(find(scene, OBJECTS[index]));
        };
    };

    return {
        "441": {
            1: (clip) => frame1(scene, clip),
            2: (clip) => frame2(scene, clip),
            33: () => frame33(scene),
            36: () => play(find(scene, "fish2")),
            38: (clip) => frame38(scene, clip),
            39: (clip) => frame39(scene, clip)
        },
        "138": { 1: setupInstructions },
        "142": { 1: (clip) => setupStartScreen(scene, clip), 2: setupInstructionsPage },
        "148": { 19: resetToStart },
        "170": { 16: (clip) => gotoAndStop(clip.parent, "empty") },
        "183": { 1: stopHidingHotspot, 50: () => hookEmptied(scene) },
        "207": { 19: resetToStart },
        "211": { 19: resetToStart },
        "237": { 1: setupIcebox },
        "256": { 1: hideBigFishSpots },
        "257": { 249: playObject(1), 311: playObject(6), 489: playObject(3), 769: () => play(find(scene, "bigFish")) },
        "258": { 165: (clip) => gotoAndStop(getChild(clip, "obj"), 3), 227: () => gameOver(scene) },
        "264": { 1: stopObject, 2: startJelly, 160: (clip) => stop(getChild(clip, "obj")) },
        "267": { 1: (clip) => hide(clip, "hotspot") },
        "272": { 1: stopHidingHotspot },
        "275": { 2: () => markSharkActive(scene), 101: () => releaseShark(scene, "Right") },
        "276": { 2: () => markSharkActive(scene), 101: () => releaseShark(scene, "Left") },
        "278": { 1: (clip) => setText(clip, "label", getText("ingame_1UP")) },
        "279": { 11: parkOneupText },
        "298": { 148: () => playSound(scene, "snip", 1), 149: () => crabHit(scene) },
        "301": { 1: stopHidingHotspot },
        "302": { 49: (clip) => gotoAndPlay(clip, 1) },
        "303": { 1: stopObject, 2: (clip) => play(getChild(clip, "obj")), 140: (clip) => stop(getChild(clip, "obj")) },
        "304": { 23: resetFlee },
        "305": { 23: resetFlee },
        "314": { 237: (clip) => finishPuffle(scene, clip) },
        "326": { 2: (clip) => setText(clip, "newWorm", getText("ingame_newworm")) },
        "341": { 1: setCollectLabel, 2: setCollectLabel },
        "347": { 1: (clip) => setupWindow(clip, getText("ui_gameover")) },
        "439": { 1: (clip) => setupWindow(clip, getText("ingame_bigfish")) },
        "440": { 110: (clip) => stop(getChild(clip, "arm")), 133: (clip) => play(getChild(clip, "arm")), 159: (clip) => stop(getChild(clip, "arm")) }
    };
}

// clip events

function moveAcross(scene, clip, name, step, limit, home) {
    const state = scene.gameState;
    const isShark = name.startsWith("shark");
    if(state[`${name}Move`] === true) {
        setX(clip, clip.matrix[4] + step);
    }

    if(state[`${name}Move`] === true && isShark) {
        sharkDist(scene, name);
    }

    const passed = step > 0 ? clip.matrix[4] > limit : clip.matrix[4] < limit;
    if(!passed) {
        return;
    }

    setX(clip, home);
    state[`${name}Move`] = false;
    if(isShark) {
        state.sharkActive = false;
    }
}

function setGrayBigFishScore(scene, clip) {
    if(scene.gameState.grayFishMode) {
        setText(clip, "fishNum", `${getGrayScore(scene.gameState)}\n${getText("ingame_bigfishscore")}\n`);
    }
}

function hideWithoutGray(scene, clip) {
    if(scene.gameState.grayFishMode === false) {
        clip.visible = false;
    }
}

function createClipEvents(scene) {
    const rules = uiData.rules;
    const sharkStep = rules.sharkSpeed;
    const kickerStep = rules.kickerSpeed;
    const grayLoad = { load: (clip) => hideWithoutGray(scene, clip) };
    const bigFishScore = { load: (clip) => setText(clip, "fishNum", getBigFishScore(scene.gameState)) };
    const grayBigFishScore = { load: (clip) => setGrayBigFishScore(scene, clip) };

    return {
        "441:1:480": { enterFrame: () => engineLoop(scene) },
        "441:3:8": { enterFrame: () => lineScale(scene) },
        "441:3:126": { enterFrame: () => pengCtrl(scene) },
        "441:3:139": { enterFrame: (clip) => updateIceboxCount(scene, clip) },
        "441:33:5": { enterFrame: (clip) => watchBigFish(scene, clip) },
        "441:33:33": { enterFrame: (clip) => moveAcross(scene, clip, "sharkLeft", sharkStep, 1500, -100) },
        "441:33:40": { enterFrame: (clip) => moveAcross(scene, clip, "sharkRight", -sharkStep, -700, 1000) },
        "441:33:67": { enterFrame: (clip) => moveAcross(scene, clip, "kickerRight", -kickerStep, -300, 1000) },
        "441:33:69": { enterFrame: (clip) => moveAcross(scene, clip, "kickerLeft", kickerStep, 1000, -300) },
        "441:33:300": { enterFrame: () => lineMask(scene) },
        "441:38:311": { load: hideGameOver },
        "183:1:4": grayLoad,
        "183:3:4": grayLoad,
        "183:4:13": grayLoad,
        "440:164:29": { load: (clip) => nextFrame(clip) },
        "440:202:32": grayBigFishScore,
        "440:210:32": bigFishScore
    };
}

function pengCtrl(scene) {
    const state = scene.gameState;
    const penguin = find(scene, "penguin");
    const isHit = find(scene, "hook").isHit;
    if(penguin.frame < 10 && (isHit === true || isHit === false)) {
        gotoAndStop(penguin, getPenguinFrame(scene));
    }

    gotoAndStop(getChild(penguin, "wormCan"), state.lives < 1 ? 2 : 1);
}

function getPenguinFrame(scene) {
    if(find(scene, "hook").isHit === true) {
        return 3;
    }

    if(mouseY(scene) <= scene.gameState.icepoint) {
        return 1;
    }

    return 2;
}

function updateIceboxCount(scene, clip) {
    if(scene.gameState.fishCaught !== undefined) {
        setText(clip, "fishNum", String(scene.gameState.fishCaught));
    }
}

function watchBigFish(scene, clip) {
    if(clip.frame > 1 && find(scene, "hook").frame === 5) {
        bigFishHit(scene);
    }
}

// buttons

function createButtonActions(scene) {
    const collect = {
        rollOver: (button) => gotoAndStop(getChild(button.parent, "collectCoins"), 2),
        rollOut: (button) => gotoAndStop(getChild(button.parent, "collectCoins"), 1)
    };

    return {
        "b204": { release: () => getWorm(scene, 30) },
        "b332": { release: () => exitGame(scene) },
        "b344": Object.assign({ release: () => finishGame(scene) }, collect),
        "b436": Object.assign({ release: () => finishGame(scene, uiData.rules.coins.bigFish) }, collect)
    };
}
