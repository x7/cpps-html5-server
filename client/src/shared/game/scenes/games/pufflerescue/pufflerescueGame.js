import Phaser from "phaser";
import symbols from "../../../gamedata/games/pufflerescue/symbols.json";
import { playMusic, playSound, startMovie, stopAllSounds } from "../movie/movieGameHelper.js";
import { getLocaleText, random } from "../movie/moviePlayer.js";
import { followTarget, moveCamera } from "./pufflerescueCamera.js";
import { buildNextLevel, firstSetup, getInfo, showSaved, updateColor, volcanoFrame, tileIndex, SKY_CONDITIONS } from "./pufflerescueLevel.js";
import { chooseMemberTheme, chooseTheme, climateSelectionFrame, countScore, fitLabel, gameOverInfo, handleEndGame, hideInstructions, hudFrame, introFrame, introLabel, introPopupDone, localeLabel, menuFrame, rescueRating, scaleText, seaButtonFrame, setBackdrop, showInstructions, showWindow, stageCompleteFrame, stageCompleteInfo } from "./pufflerescueMenus.js";
import { forceSide, readInput, waterCheck } from "./pufflerescueMovement.js";
import { createPartScripts } from "./pufflerescueParts.js";
import { earnStamp } from "../../../minigames/gameStamps.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

const UNDERWATER_ROOM = "UnderwaterScene";
const UNDERWATER_SPOT = [540, 474];

export function startGame(scene, movieHolder) {
    const engine = createEngine(scene);
    const parts = createPartScripts(scene, engine);
    scene.engine = engine;
    startMovie(scene, movieHolder, {
        frames: { ...createFrameScripts(scene, engine), ...parts.frames },
        clipEvents: createClipEvents(scene, engine),
        buttons: createButtonActions(scene, engine),
        playSound: (name) => playSound(scene, name)
    }, { rootVars: scene.gameState, names: symbols });
}

export function keyDown(scene) {
    for(const listener of scene.gameState.keyListeners) {
        listener();
    }
}

function createEngine(scene) {
    const game = () => scene.gameState;

    return {
        findAngle: (fromX, fromY, toX, toY) => findAngle(game(), fromX, fromY, toX, toY),
        findDistance: (fromX, fromY, toX, toY) => findDistance(game(), fromX, fromY, toX, toY),
        findMotionFromAngle: (angle, strength) => findMotionFromAngle(game(), angle, strength),
        scaleText: (target, maxWidth) => scaleText(game(), target, maxWidth),
        updateColor: (target, skipTint) => updateColor(target, skipTint),
        getInfo: (offsetX, offsetY, name) => getInfo(scene, offsetX, offsetY, name),
        achievementUnlocked: (name, posX, posY) => achievementUnlocked(scene, name, posX, posY),
        buildNextLevel: () => buildNextLevel(scene),
        dieReset: () => dieReset(scene),
        forceLeft: () => forceSide(scene, -1),
        forceRight: () => forceSide(scene, 1),
        showPoints: (x, y) => showPoints(scene, x, y),
        showGlow: () => showGlow(scene),
        showSaved: () => showSaved(scene),
        centerOnTile: () => snapToTile(scene),
        waterCheck: () => waterCheck(scene),
        root: () => rootClip(scene),
        holder: () => holder(scene),
        player: () => playerClip(scene),
        tileAt: (column, row) => tileAt(scene, column, row),
        isRoot: (clip) => clip != null && clip === rootClip(scene),
        sendStamp: earnStamp
    };
}

function createFrameScripts(scene, engine) {
    const wrap = (handler) => (clip) => handler(scene, clip);
    const playIntroMusic = (name) => (clip) => {
        clip.stop();
        playMusic(scene, name);
    };
    const dropPopup = (clip) => {
        clip.parent?.parent.child("popup")?.remove();
    };

    return {
        "root:1": wrap(menuFrame),
        "root:3": wrap(introFrame),
        "root:6": wrap(gameplayFrame),
        "iceIntro:1": playIntroMusic("music119"),
        "caveIntro:1": playIntroMusic("music120"),
        "underwaterIntro:1": playIntroMusic("music121"),
        "introInstructions:1": (clip) => introLabel(scene, clip),
        "introMovie:1": dropPopup,
        "levelPicker:1": wrap(climateSelectionFrame),
        "levelButtons:1": wrap(seaButtonFrame),
        "playLabel:2": (clip) => {
            clip.stop();
            localeLabel(scene, clip, 4, "play_txt", "play_txt", 70);
        },
        "menuInstructionsLabel:2": (clip) => {
            clip.stop();
            localeLabel(scene, clip, 3, "instructions_txt", "instructions_txt", 87);
        },
        "instructionsTitle:1": (clip) => localeLabel(scene, clip, 4, "instructions_txt", "instructions_txt", 150),
        "backLabel:1": (clip) => localeLabel(scene, clip, 4, "back_txt", "back_txt", 40),
        "goodJobLabel:1": (clip) => {
            const text = getLocaleText("goodJob_txt", false).replace("%0", scene.gameState.myPlayerNickname);
            fitLabel(scene, clip, 4, "goodJob_txt", text, 340);
        },
        "pressAnyKeyLabel:1": (clip) => localeLabel(scene, clip, 4, "pressAnyKey_txt", "pressAnyKey_txt", 340),
        "secretCoinsLabel:1": (clip) => localeLabel(scene, clip, 4, "getCoins_txt", "enter_txt", 80),
        "secretEntranceLabel:1": (clip) => localeLabel(scene, clip, 4, "gameOver_txt", "secretEntrance_txt", 340),
        "gameOverCoinsLabel:1": (clip) => {
            const id = scene.gameState.totalPuffles > 0 ? "getCoins_txt" : "exit_txt";
            localeLabel(scene, clip, 4, "getCoins_txt", id, 80);
        },
        "gameOverLabel:1": (clip) => localeLabel(scene, clip, 4, "gameOver_txt", rescueRating(scene.gameState.totalPuffles), 340),
        "stageCompleteArt:1": wrap(stageCompleteInfo),
        "secretEntranceArt:1": (clip) => {
            gameOverInfo(scene, clip);
            clip.child("coinart")?.gotoAndStop(scene.gameState.coinsEarned + 1);
        },
        "gameOverArt:1": wrap(gameOverInfo),
        "gameOver:1": (clip) => {
            const game = scene.gameState;
            game.coinsEarned = Math.round(game.scoreN / 10);
            handleEndGame(scene);
        },
        "stageComplete:24": wrap(stageCompleteFrame),
        "scoreDisplay:1": wrap(hudFrame),
        "cheatPanel:1": (clip) => {
            const checked = { true: "on", false: "off" };
            const state = checked[scene.gameState.showAchievements];
            if(state != null) {
                clip.child("checkbox")?.gotoAndStop(state);
            }
        },
        "themeIntro:1": () => stopAllSounds(scene),
        "themeIntro:242": wrap(introPopupDone)
    };
}

function gameplayFrame(scene, clip) {
    const game = scene.gameState;
    setBackdrop(scene);
    clip.onEnterFrame = () => mainLoop(scene);
    clip.stop();
    game.hasKeyPin = scene.hasItem(7016);
    if(random(20) === random(20)) {
        game.hasKeyPin = false;
    }

    game.achievementMode = true;
    game.qacheatsMode = false;
    game.showAchievements = false;
    if(game.initialSetup !== true) {
        firstSetup(scene, clip);
    }

    game.frameN = 0;
}

function mainLoop(scene) {
    const game = scene.gameState;
    if(game.levelDone === false) {
        game.frameN++;
        game.thread = game.frameN % 2 === 0 ? "odd" : "even";
        game.frameTimerN++;
        game.secondsN = Math.round(game.frameTimerN / 24);
    }

    game.threadN++;
    if(game.threadN > 2) {
        game.threadN = 1;
    }

    game.thread2N++;
    if(game.thread2N > 5) {
        game.thread2N = 1;
    }

    if(game.playerReady === true) {
        readInput(scene);
    }

    if(game.playerRiding === true) {
        followTarget(scene);
    }

    moveCamera(scene);
    if(holder(scene).vars.tinting === true) {
        updateColor(holder(scene));
    }

    const background = rootClip(scene).child("bg");
    if(background?.vars.tinting === true) {
        updateColor(background);
    }

    countScore(game);
    if(game.theme === "temple") {
        game.flashLightN = game.flashLightN > -1 ? game.flashLightN - 0.002 : -1;
        return;
    }

    if(game.theme === "volcanoe") {
        volcanoFrame(scene);
    }
}

function createClipEvents(scene, engine) {
    return {
        nextStage: {
            press: (clip) => {
                buildNextLevel(scene);
                clip.parent?.remove();
            }
        }
    };
}

function createButtonActions(scene, engine) {
    const shift = (name, offset) => (clip) => {
        const host = clip.parent;
        host.child(name).y = host.vars[`${name}GroundY`] + offset;
    };

    return {
        playSnow: {
            release: (clip) => {
                chooseTheme(scene, "snow");
                shift("play1", -5)(clip);
                clip.parent.vars.play1Down = false;
            },
            press: (clip) => {
                shift("play1", 0)(clip);
                clip.parent.vars.play1Down = true;
            },
            rollOver: shift("play1", -5),
            rollOut: shift("play1", 0)
        },
        playTemple: {
            release: (clip) => {
                chooseMemberTheme(scene, "temple", "game_rescue_level1");
                shift("play2", -5)(clip);
                clip.parent.vars.play2Down = false;
            },
            press: (clip) => {
                shift("play2", 0)(clip);
                clip.parent.vars.play2Down = true;
            },
            rollOver: shift("play2", -7),
            rollOut: shift("play2", 0)
        },
        showInstructions: {
            release: (clip) => showInstructions(scene, clip),
            press: (clip) => {
                const host = clip.parent;
                host.parent.child("instructiontxt").y = host.vars.instructiontxtGroundY;
                host.vars.instructiontxtDown = true;
            },
            rollOver: (clip) => clip.parent.parent.child("instructiontxt").y = clip.parent.vars.instructiontxtGroundY - 3,
            rollOut: (clip) => clip.parent.parent.child("instructiontxt").y = clip.parent.vars.instructiontxtGroundY
        },
        hideInstructions: {
            release: (clip) => hideInstructions(clip)
        },
        skipIntro: {
            release: (clip) => clip.parent?.parent.child("popupIntro.art")?.gotoAndPlay("endScene")
        },
        leaveEarly: {
            release: () => {
                const game = scene.gameState;
                game.coinsEarned = Math.round(game.scoreN);
                handleEndGame(scene);
                showWindow(scene, game.coinsEarned);
            }
        },
        collectGameOverCoins: {
            release: () => showWindow(scene, scene.gameState.scoreD)
        },
        collectSecretCoins: {
            release: () => showWindow(scene, Math.round(scene.gameState.scoreN), UNDERWATER_ROOM, UNDERWATER_SPOT)
        },
        closeMenu: {
            enabled: (clip) => clip.parent?.vars.instructionsUp !== true,
            release: () => {
                showWindow(scene, 0);
                handleEndGame(scene);
            }
        }
    };
}

export function resetGameState(scene) {
    scene.gameState = {
        keyListeners: [],
        windowShown: false,
        gameAlreadyEnded: false
    };
}

export function rootClip(scene) {
    return scene.movie.root;
}

export function holder(scene) {
    return rootClip(scene).child("gameplayHolder");
}

export function playerClip(scene) {
    return holder(scene)?.child("player");
}

export function tileAt(scene, column, row) {
    return holder(scene).child(`environment.tiles.t_${column}_${row}`);
}

export function findAngle(game, fromX, fromY, toX, toY) {
    const angle = Math.atan2(toY - fromY, toX - fromX);
    game.Angle = Math.round(angle / Math.PI * 180);
}

export function findDistance(game, fromX, fromY, toX, toY) {
    const x = Math.round(toX - fromX);
    const y = Math.round(toY - fromY);
    game.Distance = Math.round(Math.sqrt(x * x + y * y));
}

export function findMotionFromAngle(game, angle, strength) {
    game.pushX = Math.cos(Phaser.Math.DegToRad(angle)) * strength;
    game.pushY = Math.sin(Phaser.Math.DegToRad(angle)) * strength;
}

export function snapToTile(scene) {
    const game = scene.gameState;
    const player = playerClip(scene);
    player.x = tileIndex(game, player.x, 0) * game.tileSize;
    player.y = tileIndex(game, player.y, 0) * game.tileSize;
    game.playerTargetOffsetX = 0;
    game.playerTargetOffsety = 0;
}

export function currentTile(scene) {
    const game = scene.gameState;
    const player = playerClip(scene);

    return tileAt(scene, tileIndex(game, player.x, 0), tileIndex(game, player.y, 0));
}

export function addSkyAchievements(scene) {
    const game = scene.gameState;
    if(game.theme !== "volcanoe" || game.stageN < 7) {
        return;
    }

    const check = SKY_CONDITIONS[game.levelN];
    if(check == null || !check(game)) {
        return;
    }

    game.zoomParts = true;
    const parts = holder(scene)?.child("environment.parts");
    const balloons = holder(scene)?.child("aboveHolder.balloonHolder");
    let depth = 2000;
    for(const item of scene.ui.skyBalloons[game.levelN]) {
        const balloon = parts?.attach(item.export, `${item.export}${depth}`, depth);
        balloon.setPosition(item.x, item.y);
        balloon.setScale(1);
        const twin = balloons?.attach(`${item.export}twin`, `twin${depth}`, depth);
        twin.setPosition(balloon?.x, balloon?.y);
        twin.setScale(1);
        if(balloon != null) {
            balloon.vars.twin = twin;
            Object.assign(balloon.vars, item.vars);
        }

        if(item.facing != null) {
            balloon.vars.facingD = item.facing;
            balloon?.child("art.art")?.gotoAndStop(item.facing);
        }

        depth++;
    }
}

function dieReset(scene) {
    const game = scene.gameState;
    const hud = rootClip(scene).child("hud");
    if(game.lives <= 0) {
        hud.attach("popup_gameover", "popup", 10).setPosition(380, 240);
        return;
    }

    game.lives--;
    if(game.lives === 0) {
        game.almostLost = true;
    }

    hud.child("hud_display.lives").gotoAndStop(game.lives + 1);
    const player = playerClip(scene);
    player.gotoAndStop(game.playerStyle);
    player.child("art").gotoAndStop("still");
    game.playerDirection = "up";
    player.setPosition(game.checkPointX * game.tileSize, game.checkPointY * game.tileSize);
    player.alpha = 1;
    game.playerReady = true;
    game.playerRiding = false;
    game.playerTargetOffsetX = 0;
    game.playerTargetOffsety = 0;
    game.platformPause = false;
    showGlow(scene);
    if(game.playerStyle === "jet") {
        game.hasFlew = false;
        game.playerMotionZ = 0;
        game.playerPosZ = 100;
        player.child("art").setScale(game.playerPosZ / 100);
    }
}

export function showGlow(scene) {
    const game = scene.gameState;
    const player = playerClip(scene);
    const glow = holder(scene).child("particles").attach("glow", "glow", 1);
    glow.setPosition(player.x + game.tileSize / 2, player.y + game.tileSize / 2);
}

function showPoints(scene, x, y) {
    const player = playerClip(scene);
    const poof = holder(scene).child("particles").attach("popup_pts", "poof", 2);
    poof.setPosition(x ?? player.x + 25, y ?? player.y + 25);
}

export function achievementUnlocked(scene, name, posX, posY) {
    const game = scene.gameState;
    const info = scene.ui.achievements[name];
    if(game.achievementMode !== true || info == null) {
        return;
    }

    if(info.theme != null && game.theme !== info.theme) {
        return;
    }

    if(game[info.flag] !== false) {
        return;
    }

    if(info.badge) {
        const badge = holder(scene)?.child("aboveHolder")?.attach("secretbadge", "secretbadge", 100);
        badge.setPosition(posX, posY);
    }

    if(info.points > 0) {
        game.scoreN += info.points;
        trackEarned("pickup", info.points);
        game.pts = `+ ${info.points}`;
        showPoints(scene);
    }

    game[info.flag] = true;
    game.achievementdescrip = info.text;
    if(info.stamp != null) {
        earnStamp(info.stamp);
    }

    if(name === "lightupballoons") {
        for(let i = 1; i <= 3; i++) {
            holder(scene)?.child(`aboveHolder.balloonHolder.secretlightupballoon${i}`)?.gotoAndStop("shrinkaway");
        }
    }
}
