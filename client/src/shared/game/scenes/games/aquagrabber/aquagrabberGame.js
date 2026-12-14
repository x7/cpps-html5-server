import { uiData } from "./aquagrabberData.js";
import { addSFX, loadGroups, playSound, startMusic, stopAllSounds, stopMusic, stopSFX } from "./aquagrabberHelper.js";
import { LEVELS, PLANTS, WINDY_PLANTS } from "./aquagrabberLevels.js";
import { bubbleFound, hurtPlayer, startGameplay, updateFloodGraphics } from "./aquagrabberEngine.js";
import { addPuffleCalls, setupPuffle } from "./aquagrabberPuffle.js";
import { CLAM_WATERS_FRAMES, startCaveController } from "./aquagrabberClamWaters.js";
import { SODA_SEAS_FRAMES, startSodaCaveController } from "./aquagrabberSodaSeas.js";
import { CRATER_FRAMES } from "./aquagrabberCraters.js";
import { SPRITE_FRAMES } from "./aquagrabberSprites.js";
import { MENU_BUTTONS, MENU_FRAMES } from "./aquagrabberMenus.js";
import { kid } from "./aquagrabberWorld.js";
import {
    attachMovie,
    createEmptyMovieClip,
    createMovie,
    createMovieView,
    gotoAndStop,
    loadMovie,
    random,
    removeMovieClip,
    renderMovie,
    stop,
    tickMovie
} from "./aquagrabberMovie.js";

const ACHIEVEMENTS = [72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92];
const LOAD_WAIT = 5000;
const CAVES = [null, startCaveController, startSodaCaveController];

// root functions the clips call into

function createRootVars(scene) {
    const g = {};
    const root = () => scene.movie.root;
    Object.assign(g, {
        mc: () => kid(root(), "mc"),
        bg: () => kid(root(), "bg_mc"),
        hurtPlayer: () => hurtPlayer(scene, g),
        addSFX: (name, loops, volume, delay) => addSFX(scene, name, loops, volume, delay),
        stopSFX: (name) => stopSFX(scene, name),
        stopAllSounds: () => stopAllSounds(scene),
        updatefloodgraphics: () => updateFloodGraphics(g, kid(g.mc(), "sub")),
        bubbleFound: (bubble) => bubbleFound(g, bubble),
        sendStamp: (id) => scene.sendStamp(id),
        detectAchievement: (id) => {
            if(g["achievement" + id + "Done"] == false) {
                g["achievement" + id + "Done"] = true;
                scene.sendStamp(id);
            }
        },
        playerReset: () => playerReset(scene, root()),
        deleteGameplay: () => deleteGameplay(scene, root()),
        loadLevel1: () => loadLevel(root(), 1),
        loadLevel2: () => loadLevel(root(), 2),
        getCoins: () => scene.sendGameOver(g.coins ?? 0)
    });
    addPuffleCalls(g, g.mc);

    return g;
}

// root timeline

function firstFrame(root) {
    stop(root);
    for(const id of ACHIEVEMENTS) {
        root.vars["achievement" + id + "Done"] = false;
    }

    gotoAndStop(root, "start");
}

function loadTitle(root) {
    const art = createEmptyMovieClip(root, "art", 101);
    loadMovie(art, "titlescreens");
}

function addHud(root) {
    const hud = attachMovie(root, "hudbar", "hudbar", 200);
    hud._x = 0;
    hud._y = 0;
    root.vars.hudSetting = "blend";
    hud.vars.revealed = true;
}

function startFrame(scene, root) {
    const g = root.vars;
    g.hasPuffle = scene.hasPuffle();
    loadTitle(root);
    Object.assign(g, { levelNum: 1, lives: 2, coins: 0, coincount: 0, qualityMode: "high", helperOver: false, helperOn: false });
    addHud(root);
}

function levelSelectFrame(scene, root) {
    stopMusic(scene);
    loadTitle(root);
    addHud(root);
    removeMovieClip(kid(root, "mc"));
}

function gameOverFrame(root) {
    stop(root);
    root.onEnterFrame = null;
    gotoAndStop(kid(root, "hudbar"), "exitOnly");
}

// levels

function placeClip(mc, entry) {
    const [parentName, name, depth, x, y, , extra] = entry;
    const parent = parentName === "" ? mc : kid(mc, parentName);
    const clip = createEmptyMovieClip(parent, name, depth);
    clip._x = x;
    clip._y = y;
    Object.assign(clip, extra ?? {});
}

function loadLevel(root, levelNum) {
    const g = root.vars;
    const level = LEVELS[levelNum];
    const mc = createEmptyMovieClip(root, "mc", 1);
    const layers = [["tiles_mc", 1], ["hazards_mc", 2], ["creatures", 3], ["fg_mc", 3001]];
    for(const [name, depth] of layers) {
        createEmptyMovieClip(mc, name, depth);
    }

    for(const entry of level.clips) {
        placeClip(mc, entry);
    }

    Object.assign(g, {
        partsFound: 0,
        playerx: level.player[0],
        playery: level.player[1],
        depthFactor: level.depthFactor,
        shipparts: level.shipparts,
        shippartsNeeded: level.shippartsNeeded,
        netX: level.net[0],
        netY: level.net[1]
    });
    if(levelNum == 1) {
        g.whitepearlsfound = 0;
    }

    const sea = kid(g.bg(), "seaGradient");
    gotoAndStop(sea, g.levelNum);
    gotoAndStop(kid(sea, "sea"), 1);
    gotoAndStop(kid(root, "preloader_mc"), "loadlevel" + g.levelNum);
}

// the preloader loads every swf, then waits 5 seconds like the real one did

function loadLevelClips(root, levelNum) {
    const g = root.vars;
    const level = LEVELS[levelNum];
    const mc = g.mc();
    for(const layer of ["tiles_mc", "fg_mc", "hazards_mc"]) {
        loadMovie(kid(mc, layer), level.tiles);
    }

    // the kraken only shows up one time in twenty
    const krakenHere = random(20) == random(20);
    for(const [parentName, name, , , , media] of level.clips) {
        if(media == null || (level.rareClips.includes(name) && !krakenHere)) {
            continue;
        }

        loadMovie(kid(mc, parentName === "" ? name : parentName + "." + name), media);
    }

    CAVES[levelNum](kid(mc, "bgController"));
}

function setPart(mc, idx, frame) {
    const part = kid(mc, "shippart" + idx);
    gotoAndStop(part, frame);
    Object.assign(part.vars, { partN: idx, collected: false, pauseMode: true, popped: false });
}

function finishClamWaters(g, mc) {
    setPart(mc, 1, 1);
    setPart(mc, 2, 2);
    const creatures = kid(mc, "creatures");
    gotoAndStop(kid(creatures, "fluffy"), "show");
    const back = kid(creatures, "clam_big_back");
    gotoAndStop(back, "back");
    back.vars.clamPart = "back";
    const front = kid(mc, "clam_big_front");
    gotoAndStop(front, "front");
    front.vars.clamPart = "front";
    for(let i = 1; i <= 5; i++) {
        gotoAndStop(kid(creatures, "clam_small" + i), "show");
    }

    kid(creatures, "clam_small" + (random(5) + 1)).vars.blackPearl = true;
    kid(mc, "crater1").vars.popTime = 60;
}

function setPlant(mc, name, plantType, thread, idN) {
    const plant = kid(mc, name);
    plant.vars.plantType = plantType;
    gotoAndStop(plant, "show");
    plant.vars.stateN = 1;
    plant.vars.thread = thread;
    if(idN != null) {
        plant.vars.idN = idN;
    }
}

function finishSodaSeas(g, mc) {
    for(let i = 1; i <= 5; i++) {
        setPart(mc, i, 1);
    }

    setPart(mc, 6, 2);
    kid(mc, "shippart6").vars.trapSet = false;
    const worm = kid(mc, "shippart7");
    gotoAndStop(worm, 3);
    gotoAndStop(kid(worm, "art"), "hide");
    Object.assign(worm.vars, { partN: 7, collected: false, pauseMode: true, popped: false, definition: "worm" });
    for(const [name, , , , plantType, thread] of PLANTS) {
        setPlant(mc, name, plantType, thread);
    }

    WINDY_PLANTS.forEach(([name], idx) => setPlant(mc, name, 11, 5, idx + 1));
    finishSodaCreatures(kid(mc, "creatures"), mc);
}

function finishSodaCreatures(creatures, mc) {
    const names = ["puffy", "puffy2", "puffy3", "puffy4", "puffy5", "puffy6"];
    names.forEach((name, idx) => {
        kid(creatures, name).vars.inOrbit = idx >= 4;
    });
    for(const name of names) {
        gotoAndStop(kid(creatures, name), "show");
    }

    gotoAndStop(kid(creatures, "grandpuffy"), "hide");
    gotoAndStop(kid(mc, "grandbubbles"), "hidebubbles");
    gotoAndStop(kid(creatures, "crabby"), "hide");
    gotoAndStop(kid(creatures, "crabbyhouse"), "househide");
    gotoAndStop(kid(creatures, "treasurepile.art"), 100);
}

const FINISH = [null, finishClamWaters, finishSodaSeas];

function finishedLoading(scene, root, preloader, levelNum) {
    const g = root.vars;
    FINISH[levelNum](g, g.mc());
    startMusic(scene, LEVELS[levelNum].music);
    removeMovieClip(kid(root, "art"));
    gotoAndStop(root, "game");
    gotoAndStop(preloader, 1);
}

function preloadLevel(scene, levelNum) {
    return (clip) => {
        stop(clip);
        const root = scene.movie.root;
        const g = root.vars;
        const level = LEVELS[levelNum];
        Object.assign(g, { completeC2: false, completeC3: true, timeLimit: level.timeLimit, completeC4: level.timeLimit });
        loadLevelClips(root, levelNum);
        // the level art downloads during the loading wait
        loadGroups(scene, [level.tiles], () => {});
        const started = performance.now();
        clip.onEnterFrame = () => {
            if(performance.now() > started + LOAD_WAIT) {
                clip.onEnterFrame = null;
                finishedLoading(scene, root, clip, levelNum);
            }
        };
    };
}

function levelMaps(name) {
    return (clip) => {
        Object.assign(clip.vars, structuredClone(uiData.maps[name]));
    };
}

// game over and resets

function deleteGameplay(scene, root) {
    const g = root.vars;
    removeMovieClip(kid(root, "alarmClock"));
    g.subAlive = false;
    removeMovieClip(g.mc());
    root.onEnterFrame = null;
    stopAllSounds(scene);
}

function resetSub(g, mc) {
    const sub = kid(mc, "sub");
    updateFloodGraphics(g, sub);
    gotoAndStop(sub, "normal");
    kid(sub, "cabin").visible = true;
    removeMovieClip(kid(mc, "cabin"));
    sub._rotation = 0;
    Object.assign(g, { wallspin: 0, speedX: 0, speedY: 0, speed: 0, thread: 0 });
    const water = kid(sub, "cabin.water");
    water._rotation = sub._rotation * -1;
    kid(sub, "cabin.water2")._rotation = water._rotation;
    sub._x = g.playerx;
    sub._y = g.playery;
    sub._xscale = 100;
    sub._yscale = 100;
    sub.visible = true;
    gotoAndStop(kid(sub, "jaw"), "still");
}

function endGame(scene, root, frame) {
    const g = root.vars;
    deleteGameplay(scene, root);
    g.disableExit = false;
    gotoAndStop(root, "gameOver");
    const endArt = kid(root, "endArt");
    gotoAndStop(endArt, frame);
    if(g.hasPuffle == true) {
        gotoAndStop(kid(endArt, "art.puffle"), "show");
    }
}

function playerReset(scene, root) {
    const g = root.vars;
    if(g.lives > 0) {
        g.lives--;
        Object.assign(g, { evacuate: false, subAlive: true, flood: 1 });
        resetSub(g, g.mc());
        Object.assign(g, { mouthOpen: false, playerInvincible: false, cameraLocked: false, disableExit: false });
        if(g.hasPuffle == true) {
            setupPuffle(g, g.mc());
        }

        g.completeC3 = false;
        return;
    }

    if(g.treasure >= g.shippartsNeeded) {
        return;
    }

    endGame(scene, root, g.treasure > 0 ? "ok" : "bad");
}

// buttons

function exitButton(scene, clip) {
    const root = scene.movie.root;
    const g = root.vars;
    if(g.disableExit == true) {
        return;
    }

    if(root.frame != 4) {
        g.getCoins();
        gotoAndStop(root, "gameover");
        gotoAndStop(clip.parent?.parent?.parent, "hide");
        return;
    }

    deleteGameplay(scene, root);
    g.hudSetting = "show";
    gotoAndStop(root, "levelSelect");
    gotoAndStop(clip.parent?.parent?.parent, "hide");
}

function qualityButton(scene, mode) {
    return (clip) => {
        scene.movie.root.vars.qualityMode = mode;
        gotoAndStop(clip.parent, mode);
    };
}

function createButtons(scene) {
    return {
        b934: { release: (clip) => exitButton(scene, clip) },
        b944: { release: qualityButton(scene, "low") },
        b945: { release: qualityButton(scene, "high") },
        b1295: { release: () => scene.movie.root.vars.getCoins() },
        b1298: {
            release: () => {
                scene.movie.root.vars.lives = 2;
                gotoAndStop(scene.movie.root, "levelSelect");
            }
        },
        b1020: {
            press: (clip) => gotoAndStop(clip.parent, "loadlevel" + scene.movie.root.vars.levelNum)
        },
        ...MENU_BUTTONS
    };
}

function createFrames(scene) {
    return {
        "root:1": firstFrame,
        "root:2": (root) => startFrame(scene, root),
        "root:3": (root) => levelSelectFrame(scene, root),
        "root:4": (root) => startGameplay(scene, root),
        "root:5": gameOverFrame,
        "1021:1": stop,
        "1021:2": preloadLevel(scene, 1),
        "1021:3": preloadLevel(scene, 2),
        "level1:1": levelMaps("level1"),
        "level2:1": levelMaps("level2"),
        ...SPRITE_FRAMES,
        ...MENU_FRAMES(scene),
        ...CLAM_WATERS_FRAMES,
        ...SODA_SEAS_FRAMES,
        ...CRATER_FRAMES
    };
}

export function startMovie(scene, parent) {
    const scripts = {
        frames: createFrames(scene),
        clipEvents: {},
        buttons: createButtons(scene),
        ops: {},
        playSound: (sound) => playSound(scene, sound)
    };

    const movie = createMovie(scene, scripts, createRootVars(scene));
    movie.view = createMovieView(scene, parent);

    return movie;
}

export function tick(scene) {
    tickMovie(scene.movie);
}

export function render(scene) {
    renderMovie(scene.movie, scene.bodyColor);
}

export function loadMissing(scene) {
    const view = scene.movie.view;
    if(view.missing.size === 0 || scene.waiting) {
        return;
    }

    const groups = [...view.missing];
    scene.waiting = true;
    loadGroups(scene, groups, () => {
        scene.waiting = false;
        render(scene);
    });
}

