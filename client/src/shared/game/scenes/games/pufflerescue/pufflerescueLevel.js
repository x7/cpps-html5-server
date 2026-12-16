import tiles from "../../../gamedata/games/pufflerescue/tiles.json";
import { random } from "../movie/moviePlayer.js";
import { layerPlayer, zoomCamera } from "./pufflerescueCamera.js";
import { resetTint } from "./pufflerescueClips.js";
import { STYLES, variantMatches } from "./pufflerescueMenus.js";
import { applyGravity, fallInWater } from "./pufflerescueMovement.js";
import { achievementUnlocked, addSkyAchievements } from "./pufflerescueScore.js";
import { holder, playerClip, rootClip, tileAt } from "./pufflerescueState.js";

const SNOWFLAKES = 146;

export const SKY_CONDITIONS = {
    1: (game) => game.coinballoononeDone === false,
    2: (game) => game.coinballoononeDone === true && game.coinballoontwoDone === false,
    3: (game) => game.coinballoontwoDone === true && game.coinballoonthreeDone === false
};

const TEMPLE_BAGS = {
    goal3: [
        { name: "one", row: 12, column: 25 },
        { name: "two", row: 12, column: 9 },
        { name: "three", row: 2, column: 21 }
    ],
    goal2: [
        { name: "one", row: 3, column: 25 },
        { name: "two", row: 3, column: 9 }
    ],
    rest: [
        { name: "one", row: 3, column: 9 }
    ]
};

const KEYHOLE = { row: 4, column: 5 };

const LIGHTUP_BALLOONS = [
    { x: 225, y: 225 },
    { x: 625, y: 325 },
    { x: 1025, y: 375 }
];

const FEWEST_MOVES = {
    4: { moves: 70, achievement: "minimalist1" },
    7: { moves: 160, achievement: "minimalist2" },
    10: { moves: 270, achievement: "minimalist3" }
};

function defineLevelMap(scene) {
    const game = scene.gameState;
    const levels = scene.ui.levels[game.theme]?.[game.levelN];
    if(levels == null) {
        return;
    }

    if(game.theme === "volcanoe") {
        game.zoomBottombit = false;
        game.zoomParts = game.levelN === 3;
    }

    const variant = levels.find((entry) => variantMatches(game, entry.when));
    if(game.theme === "volcanoe" && game.levelN === 1 && variant.when === "rest") {
        game.zoomBottombit = true;
        game.zoomParts = true;
    }

    game.levelMap = variant.levelMap.map((row) => row.slice());
    game.partsMap = variant.partsMap.map((row) => row.slice());
    game.partsMap2 = variant.partsMap2.map((row) => row.slice());
    game.homeX = variant.homeX;
    game.homeY = variant.homeY;
    levelExtras(scene, `${game.theme}${game.levelN}`, variant.when);
}

function levelExtras(scene, level, when) {
    const game = scene.gameState;
    const balloons = holder(scene)?.child("aboveHolder.balloonHolder");
    if(level === "snow1") {
        game.tilesCrackedN = 0;
        return;
    }

    if(level === "snow2" && when === "goal3" && game.secretpuzzle1Done === true && game.secretpuzzle2Done === false) {
        game.levelMap[KEYHOLE.row][KEYHOLE.column] = tiles.snowTile.keyhole;
        balloons?.attach("secretkeyballoon", "secretkeyballoon", 1).setPosition(275, 700);

        return;
    }

    if(level === "snow3" && when === "goal3" && game.secretpuzzle2Done === true && game.secretpuzzle3Done === false) {
        game.secretlightupballoonsON = 0;
        LIGHTUP_BALLOONS.forEach(({ x, y }, position) => {
            const number = position + 1;
            balloons?.attach("secretlightupballoon", `secretlightupballoon${number}`, number).setPosition(x, y);
        });

        return;
    }

    if(level === "temple2") {
        placeCoinBags(game, TEMPLE_BAGS[when]);
    }
}

function placeCoinBags(game, bags) {
    for(const { name, row, column } of bags) {
        if(game[`runforgold${name}Done`] !== false) {
            continue;
        }

        game.partsMap[row][column] = tiles.templePart.coinBag;
        game[`coinbag${name}X`] = game.tileSize * column;
        game[`coinbag${name}Y`] = game.tileSize * row;
    }
}

function fadeCam(scene) {
    rootClip(scene).child("fader").attach("fadebox", "fadebox", 1);
}

function generateSnow(scene) {
    const sky = rootClip(scene).child("sky");
    const width = 760;
    const height = 480;
    for(let number = 1; number < SNOWFLAKES * 2; number += 2) {
        const flake = sky.attach("snowflake", `snowflake${number}`, number);
        flake.setPosition(random(width) + 1, random(height) + 1);
        Object.assign(flake.vars, {
            motionX: 0,
            motionY: 0,
            spreadX: width,
            spreadY: height,
            targetX: random(width) + 1,
            targetY: random(height) + 1
        });
    }
}

function resetCam(scene) {
    const gameplay = holder(scene);
    const player = playerClip(scene);
    gameplay.setPosition(380 - player.x, 240 - player.y);
}

function attachRow(parent, exportName, value, column, row, depth, tileSize, scaled) {
    const clip = parent.attach(exportName, `t_${column}_${row}`, depth);
    clip.setPosition(column * tileSize, row * tileSize);
    if(scaled) {
        clip.setScale(1.01);
    }

    clip.gotoAndStop(value);
    clip.vars.thread = depth % 2 === 0 ? "odd" : "even";

    return clip;
}

function buildEnvironment(scene) {
    const game = scene.gameState;
    const gameplay = holder(scene);
    game.columnes = game.levelMap[0].length;
    game.rows = game.levelMap.length;
    const environment = gameplay.createEmpty("environment", 1);
    environment.createEmpty("bottombit", 1);
    const tiles = environment.createEmpty("tiles", 2);
    const parts = environment.createEmpty("parts", 3);
    const buoys = environment.createEmpty("buoys", 4);
    environment.createEmpty("particles", 5);
    const upper = gameplay.createEmpty("environmentUpper", 3);
    upper.createEmpty("tiles", 1);
    const upperParts = upper.createEmpty("parts", 2);

    let depth = 0;
    for(let column = 0; column < game.columnes; column++) {
        for(let row = 0; row < game.rows; row++) {
            depth++;
            const tile = attachRow(tiles, `tile${game.theme}`, game.levelMap[row][column], column, row, depth, game.tileSize, true);
            Object.assign(tile.vars, { occupied: false, occupieLine: false, idN: depth });
        }
    }

    game.partN = 0;
    placeParts(scene, game.partsMap, parts, false);
    game.partN = 0;
    const second = game.theme === "snow" && game.levelN === 3 ? buoys : upperParts;
    placeParts(scene, game.partsMap2, second, true);
}

function placeParts(scene, map, parent, scaled) {
    const game = scene.gameState;
    for(let column = 0; column < game.columnes; column++) {
        for(let row = 0; row < game.rows; row++) {
            const value = map[row]?.[column];
            if(!(value > 0)) {
                continue;
            }

            game.partN++;
            attachRow(parent, `parts${game.theme}`, value, column, row, game.partN, game.tileSize, scaled);
        }
    }
}

function resetPlayer(scene) {
    const game = scene.gameState;
    game.carryN = 0;
    game.checkPointX = game.homeX;
    game.checkPointY = game.homeY;
    const player = holder(scene).attach("player", "player", 2);
    player.gotoAndStop(game.playerStyle);
    player.setPosition(game.checkPointX * game.tileSize, game.checkPointY * game.tileSize);
    game.playerReady = true;
    game.playerRiding = false;
    game.playerTarget = undefined;
    game.playerTargetOffsetX = 0;
    game.playerTargetOffsety = 0;
    game.platformPause = false;
    if(game.playerStyle === "indy") {
        game.launchpadActive = false;
    }

    if(game.playerStyle === "jet") {
        game.hasFlew = false;
    }
}

export function tileIndex(game, value, offset) {
    return Math.floor((value + game.tileSize / 2) / game.tileSize + offset);
}

export function getInfo(scene, offsetX, offsetY, name) {
    const game = scene.gameState;
    const player = playerClip(scene);
    const column = tileIndex(game, player.x, offsetX);
    const row = tileIndex(game, player.y, offsetY);
    game.gotVar = tileAt(scene, column, row)?.vars[name];
}

export function showSaved(scene) {
    const game = scene.gameState;
    const display = rootClip(scene).child("hud.hud_display");
    display.child("puffles.puffles").gotoAndStop(game.pufflesSaved + 1);
    for(let i = 1; i <= 3; i++) {
        display.child(`puffles.puffles.puffle${i}`)?.gotoAndStop(game.theme);
    }
}

function refreshHud(scene) {
    const game = scene.gameState;
    const display = rootClip(scene)?.child("hud.hud_display");
    display?.child("lives")?.gotoAndStop(game.lives + 1);
    showSaved(scene);
    display?.child("puffles.holders")?.gotoAndStop(game.puffleSavedGoal + 1);
}

export function buildNextLevel(scene) {
    const game = scene.gameState;
    game[`platformSpeedOnLevelStart${game.levelN}`] = game[`platformSpeed${game.levelN}`];
    if(game.lives < 5) {
        game.lives++;
        if(game.lives === 5 && game.almostLost === true) {
            achievementUnlocked(scene, "madcomeback", 0, 0);
        }
    }

    if(game.theme === "volcanoe" && game.lives >= 5) {
        const endurance = { 9: "endurance1", 19: "endurance2", 29: "endurance3" };
        if(endurance[game.stageN] != null) {
            achievementUnlocked(scene, endurance[game.stageN], 0, 0);
        }
    }

    game.levelN++;
    if(game.levelN > game.totalLevels) {
        game.levelN = 1;
    }

    game.stageN++;
    if(game.theme === "volcanoe") {
        speedRun(scene);
    }

    if(game.theme === "snow") {
        minimalist(scene);
    }

    const gameplay = holder(scene);
    gameplay.setPosition(0, 0);
    game.camMotionX = 0;
    game.camMotionY = 0;
    game.levelDone = false;
    game.pufflesSaved = 0;
    game.puffleSavedGoal = game[`puffleSavedGoal${game.levelN}`];
    gameplay?.child("aboveHolder")?.createEmpty("balloonHolder", 1);
    gameplay?.createEmpty("particles", 10);
    defineLevelMap(scene);
    buildEnvironment(scene);
    if(game.theme === "snow") {
        generateSnow(scene);
    }

    resetPlayer(scene);
    resetCam(scene);
    fadeCam(scene);
    refreshHud(scene);
    addSkyAchievements(scene);
}

function speedRun(scene) {
    const game = scene.gameState;
    if(game.secondsN <= 30) {
        game.fastRuns++;
        const runs = { 5: "speedDemon1", 10: "speedDemon2", 20: "speedDemon3" };
        if(runs[game.fastRuns] != null) {
            achievementUnlocked(scene, runs[game.fastRuns], 0, 0);
        }
    }

    game.frameTimerN = 0;
    game.secondsN = 0;
}

function minimalist(scene) {
    const game = scene.gameState;
    const goal = FEWEST_MOVES[game.stageN];
    if(goal != null && game.movesMade <= goal.moves) {
        achievementUnlocked(scene, goal.achievement, 0, 0);
    }
}

function easeLight(light, goal, limit) {
    if(light > goal) {
        for(let threshold = Math.min(limit, 80); threshold >= 10; threshold -= 10) {
            if(light - threshold > goal) {
                return light - (threshold / 10 + 1);
            }
        }

        return light - 1 > goal ? light - 1 : goal;
    }

    for(let threshold = limit; threshold >= 10; threshold -= 10) {
        if(light + threshold < goal) {
            return light + (threshold / 10 + 1);
        }
    }

    return light + 1 < goal ? light + 1 : goal;
}

function stepChannel(vars, name) {
    const goal = vars[`${name}G`];
    if(vars[name] > goal) {
        vars[name]--;
        return true;
    }

    if(vars[name] < goal) {
        vars[name]++;
        return true;
    }

    return false;
}

export function updateColor(target, skipTint) {
    if(target == null) {
        return;
    }

    const vars = target.vars;
    let changed = false;
    if(vars.tintLight > vars.tintLightG || vars.tintLight < vars.tintLightG) {
        const next = easeLight(vars.tintLight, vars.tintLightG, 190);
        changed = next !== vars.tintLightG;
        vars.tintLight = next;
    }

    for(const channel of ["tintRed", "tintGreen", "tintBlue"]) {
        if(stepChannel(vars, channel)) {
            changed = true;
        }
    }

    if(skipTint !== true) {
        const light = Number.isFinite(vars.tintLight) ? vars.tintLight : 0;
        const { tintRed = 100, tintGreen = 100, tintBlue = 100 } = vars;
        target.setColorTransform([tintRed / 100, tintGreen / 100, tintBlue / 100, target.color?.[3] ?? 1, light, light, light, 0]);
    }

    if(changed === false) {
        vars.tinting = false;
    }
}

export function firstSetup(scene, clip) {
    const game = scene.gameState;
    clip.child("hud.btnskip")?.remove();
    for(const info of Object.values(scene.ui.achievements)) {
        game[info.flag] = false;
    }

    game.totalLevels = 3;
    for(let i = 1; i <= 9; i++) {
        game[`platformSpeed${i}`] = 2;
        game[`platformSpeedOnLevelStart${i}`] = 2;
        game[`puffleSavedGoal${i}`] = 1;
    }

    Object.assign(game, {
        platformPause: false,
        lives: 3,
        levelN: 1,
        stageN: 1,
        pufflesSaved: 0,
        camMotionX: 0,
        camMotionY: 0,
        scoreN: 0,
        scoreD: 0,
        pufflePoints: 0,
        coinsEarned: 0,
        playerDirection: "up",
        threadN: 1,
        thread2N: 1,
        levelDone: false,
        totalPuffles: 0,
        movesMade: 0,
        secondsN: 0,
        frameTimerN: 0,
        fastRuns: 0
    });
    game.puffleSavedGoal = game[`puffleSavedGoal${game.levelN}`];
    defineLevelMap(scene);
    const gameplay = clip.createEmpty("gameplayHolder", 2);
    const background = clip.attach("bg", "bg", 1);
    background.gotoAndStop(game.theme);
    resetTint(gameplay, 0);
    resetTint(background, 0);

    const hud = clip.child("hud");
    const display = hud.attach("hud_display", "hud_display", 1);
    display.child("lives").gotoAndStop(game.lives + 1);
    display.child("puffles.holders").gotoAndStop(game.puffleSavedGoal + 1);
    gameplay.createEmpty("particles", 10);
    const above = gameplay.createEmpty("aboveHolder", 20);
    above.createEmpty("balloonHolder", 1);
    clip.createEmpty("sky", 50);
    clip.createEmpty("fader", 90);
    game.tileSize = 50;
    buildEnvironment(scene);
    game.playerStyle = STYLES[game.theme];
    themeSetup(scene);
    resetPlayer(scene);
    resetCam(scene);
    fadeCam(scene);
    game.initialSetup = true;
}

function themeSetup(scene) {
    const game = scene.gameState;
    if(game.theme === "snow") {
        generateSnow(scene);
        return;
    }

    if(game.theme === "temple") {
        Object.assign(game, { flashLightN: -2, snowballN: 100, launchpadActive: false, batN: 0 });
        return;
    }

    if(game.theme === "volcanoe") {
        Object.assign(game, {
            smokeN: 100,
            emitterLX: 0,
            emitterLY: 0,
            emitterRX: 0,
            emitterRY: 0,
            playerMotionZ: 0,
            playerPosZ: 100,
            camZoomX: game.homeX * game.tileSize + 25,
            camZoomY: game.homeY * game.tileSize + 25,
            playerAbove: false,
            hasFlew: false,
            balloonList: []
        });
        game.camZoomZ = 200 - game.playerPosZ;
    }
}

export function volcanoFrame(scene) {
    const game = scene.gameState;
    const smokeHolder = emitSmoke(scene);
    driftSmoke(game, smokeHolder?.child(`smoke${game.smokeN}`));
    applyGravity(scene);
    game.playerMotionZ *= 0.98;
    game.playerPosZ += game.playerMotionZ;
    const player = playerClip(scene);
    if(game.playerPosZ < 20) {
        game.playerPosZ = 100;
        game.playerMotionZ = 0;
        game.playerReady = false;
        game.playerDirection = "up";
        fallInWater(scene, player.child("art"));
    }

    if(game.playerPosZ > 140) {
        game.playerPosZ = 140;
        game.playerMotionZ = 0;
    }

    player.setScale(game.playerPosZ / 100);
    layerPlayer(scene);
    zoomCamera(scene);
}

function emitSmoke(scene) {
    const game = scene.gameState;
    const player = playerClip(scene);
    const penguin = player.child("art.art.penguin");
    if(!Number.isFinite(penguin?.child("art.emitterL")?.x) || !(game.playerPosZ > 40)) {
        return null;
    }

    game.smokeN--;
    if(game.smokeN < 20) {
        game.smokeN = 100;
    }

    const smokeHolder = holder(scene).child(game.playerAbove === true ? "particles" : "environment.particles");
    if(game.threadN !== 1) {
        return smokeHolder;
    }

    const smoke = smokeHolder.attach("smoke", `smoke${game.smokeN}`, game.smokeN);
    const chain = [player, player.child("art"), player.child("art.art"), penguin, penguin.child("art"), penguin.child("art.emitter")];
    game.emitterLX = chain.reduce((total, clip) => total + clip.x, 0);
    game.emitterLY = chain.reduce((total, clip) => total + clip.y, 0);
    smoke.setPosition(game.emitterLX, game.emitterLY);
    smoke.setScale(game.playerPosZ / 100);

    return smokeHolder;
}

function driftSmoke(game, smoke) {
    if(smoke == null) {
        return;
    }

    const speed = game.playerPosZ / 50;
    const wobble = () => (random(10) - 4) / 10;
    const motions = {
        left: () => ({ motionX: speed, motionY: wobble() }),
        right: () => ({ motionX: -speed, motionY: wobble() }),
        up: () => ({ motionX: wobble(), motionY: speed }),
        down: () => ({ motionX: wobble(), motionY: -speed })
    };
    const motion = motions[game.playerDirection];
    if(motion == null) {
        return;
    }

    Object.assign(smoke.vars, motion());
}
