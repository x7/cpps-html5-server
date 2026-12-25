import symbols from "../../../gamedata/games/aquagrabber/symbols.json";
import { loadGroups, playMusic, startMovie, stopMusic } from "../movie/movieGameHelper.js";
import { random } from "../movie/moviePlayer.js";
import { CLAM_WATERS_FRAMES } from "./aquagrabberClamWaters.js";
import { startGameplay } from "./aquagrabberEngine.js";
import { STAMPS, addSFX, playSound, stopAllSounds, updateFloodGraphics } from "./aquagrabberHelper.js";
import { LEVELS } from "./aquagrabberLevels.js";
import { hurtPlayer } from "./aquagrabberMap.js";
import { MENU_BUTTONS, menuFrames } from "./aquagrabberMenus.js";
import { addPuffleCalls, setupPuffle } from "./aquagrabberPuffle.js";
import { SODA_SEAS_FRAMES } from "./aquagrabberSodaSeas.js";
import { CRATER_FRAMES, SPRITE_FRAMES } from "./aquagrabberSprites.js";
import { earnStamp } from "../../../minigames/gameStamps.js";

function createLevelClips(world, level) {
    world.createEmpty("tiles_mc", 1);
    world.createEmpty("hazards_mc", 2);
    world.createEmpty("creatures", 3);
    world.createEmpty("fg_mc", 3001);

    level.creatures.forEach((creature, position) => {
        createClip(world.child("creatures"), creature, position + 1);
    });

    const objects = [...level.objects, ...(level.plants ?? []), { name: "bgController", x: 0, y: 0 }];
    objects.forEach((object, position) => {
        createClip(world, object, getDepth(object) ?? 501 + position);
    });
}

function getDepth(object) {
    if(object.layer === "back") {
        return -1;
    }

    if(object.layer === "front") {
        return 2999;
    }

    if(object.layer === "top") {
        return 3003;
    }

    return null;
}

function createClip(parent, object, depth) {
    const clip = parent.createEmpty(object.name, depth);
    clip.x = object.x;
    clip.y = object.y;
    clip.scaleX = object.scaleX ?? 1;
    clip.scaleY = object.scaleY ?? 1;
    clip.angle = object.angle ?? 0;
}

function loadLevelArt(world, level) {
    for(const layer of ["tiles_mc", "fg_mc", "hazards_mc"]) {
        world.child(layer).load(level.tiles);
    }

    const showRare = random(20) == random(20);
    for(const object of level.objects) {
        if(!object.rare || showRare) {
            world.child(object.name).load(object.art);
        }
    }

    for(const creature of level.creatures) {
        world.child("creatures").child(creature.name).load(creature.art);
    }

    for(const plant of level.plants ?? []) {
        world.child(plant.name).load("foilage");
    }
}

function setupClips(parent, entries) {
    for(const entry of entries) {
        const clip = parent.child(entry.name);
        Object.assign(clip.vars, entry.vars);
        if(entry.frame !== undefined) {
            clip.gotoAndStop(entry.frame);
        }

        if(entry.name.startsWith("shippart")) {
            const partN = Number(entry.name.slice("shippart".length));
            Object.assign(clip.vars, { partN: partN, collected: false, pauseMode: true, popped: false });
        }
    }
}

function setupPlants(world, plants) {
    const kinds = ["starfish", "shellfish", "seaweed", "anemones", "coral", "doorUp", "doorRight", "doorLeft", "doorDown", "tallAnemones", "windy"];
    let windyN = 0;
    for(const plant of plants) {
        const clip = world.child(plant.name);
        clip.vars.plantType = kinds.indexOf(plant.kind) + 1;
        clip.gotoAndStop("show");
        clip.vars.stateN = 1;
        clip.vars.thread = plant.kind === "tallAnemones" ? 4 : Math.min(clip.vars.plantType, 5);
        if(plant.kind === "windy") {
            windyN++;
            clip.vars.idN = windyN;
        }
    }
}

function createRootVars(scene) {
    const root = () => scene.movie.root;
    const game = {
        mc: () => root().child("mc"),
        bg: () => root().child("bg_mc"),
        hurtPlayer: () => hurtPlayer(game),
        addSFX: (name, loops, volume, delay) => addSFX(scene, name, loops, volume, delay),
        stopAllSounds: () => stopAllSounds(scene),
        sendStamp: earnStamp,
        detectAchievement: (id) => {
            if(game["achievement" + id + "Done"] == false) {
                game["achievement" + id + "Done"] = true;
                earnStamp(id);
            }
        },
        playerReset: () => playerReset(scene, root()),
        deleteGameplay: () => deleteGameplay(scene, root()),
        loadLevel1: () => loadLevel(root(), 1),
        loadLevel2: () => loadLevel(root(), 2),
        getCoins: () => scene.sendGameOver(game.coins ?? 0)
    };
    addPuffleCalls(game);

    return game;
}

function allStampIds() {
    const ids = Object.values(STAMPS);
    for(const level of Object.values(LEVELS)) {
        ids.push(...Object.values(level.stamps));
    }

    return ids.sort((first, second) => first - second);
}

function firstFrame(root) {
    root.stop();
    for(const id of allStampIds()) {
        root.vars["achievement" + id + "Done"] = false;
    }

    root.gotoAndStop("start");
}

function loadTitle(root) {
    const art = root.createEmpty("art", 101);
    art.load("titlescreens");
}

function addHud(root) {
    const hud = root.attach("hudbar", "hudbar", 200);
    hud.x = 0;
    hud.y = 0;
    root.vars.hudSetting = "blend";
    hud.vars.revealed = true;
}

function startFrame(scene, root) {
    const game = root.vars;
    game.hasPuffle = scene.hasPuffle();
    loadTitle(root);
    Object.assign(game, { levelNum: 1, lives: 2, coins: 0, coincount: 0, qualityMode: "high", helperOver: false, helperOn: false });
    addHud(root);
}

function levelSelectFrame(scene, root) {
    stopMusic(scene);
    loadTitle(root);
    addHud(root);
    root.child("mc")?.remove();
}

function gameOverFrame(root) {
    root.stop();
    root.onEnterFrame = null;
    root.child("hudbar").gotoAndStop("exitOnly");
}

function loadLevel(root, levelNumber) {
    const game = root.vars;
    const level = LEVELS[levelNumber];
    const world = root.createEmpty("mc", 1);
    createLevelClips(world, level);
    Object.assign(game, {
        partsFound: 0,
        playerx: level.player.x,
        playery: level.player.y,
        depthFactor: level.depthFactor,
        shipparts: level.objects.filter((object) => object.name.startsWith("shippart")).length,
        shippartsNeeded: level.partsNeeded,
        netX: level.net.x,
        netY: level.net.y,
        ...level.gameVars
    });

    const sea = game.bg().child("seaGradient");
    sea.gotoAndStop(game.levelNum);
    sea.child("sea").gotoAndStop(1);
    root.child("preloader_mc")?.gotoAndStop("loadlevel" + game.levelNum);
}

function preloadLevel(scene, clip, levelNumber) {
    clip.stop();
    const root = scene.movie.root;
    const game = root.vars;
    const level = LEVELS[levelNumber];
    Object.assign(game, { completeC2: false, completeC3: true, timeLimit: level.timeLimit, completeC4: level.timeLimit });

    const world = game.mc();
    loadLevelArt(world, level);
    level.startCave(world.child("bgController"));
    loadGroups(scene, [level.tiles], () => {});

    const started = performance.now();
    clip.onEnterFrame = () => {
        if(performance.now() > started + 5000) {
            clip.onEnterFrame = null;
            finishLoading(scene, root, clip, level);
        }
    };
}

function finishLoading(scene, root, preloader, level) {
    const world = root.vars.mc();
    setupClips(world, level.objects);
    setupPlants(world, level.plants ?? []);
    setupClips(world.child("creatures"), level.creatures);
    level.setup(world);
    playMusic(scene, level.music);
    root.child("art").remove();
    root.gotoAndStop("game");
    preloader.gotoAndStop(1);
}

function deleteGameplay(scene, root) {
    const game = root.vars;
    root.child("alarmClock")?.remove();
    game.subAlive = false;
    game.mc().remove();
    root.onEnterFrame = null;
    stopAllSounds(scene);
}

function resetSub(game, world) {
    const sub = world.child("sub");
    updateFloodGraphics(game, sub);
    sub.gotoAndStop("normal");
    sub.child("cabin")?.setVisible(true);
    world.child("cabin")?.remove();
    sub.angle = 0;
    Object.assign(game, { wallspin: 0, speedX: 0, speedY: 0, speed: 0, thread: 0 });
    const water = sub.child("cabin.water");
    water.angle = sub.angle * -1;
    sub.child("cabin.water2")?.setAngle(water.angle);
    sub.x = game.playerx;
    sub.y = game.playery;
    sub.scaleX = 1;
    sub.scaleY = 1;
    sub.visible = true;
    sub.child("jaw")?.gotoAndStop("still");
}

function endGame(scene, root, frame) {
    const game = root.vars;
    deleteGameplay(scene, root);
    game.disableExit = false;
    root.gotoAndStop("gameOver");
    const endArt = root.child("endArt");
    endArt?.gotoAndStop(frame);
    if(game.hasPuffle == true) {
        endArt?.child("art.puffle")?.gotoAndStop("show");
    }
}

function playerReset(scene, root) {
    const game = root.vars;
    if(game.lives > 0) {
        game.lives--;
        Object.assign(game, { evacuate: false, subAlive: true, flood: 1 });
        resetSub(game, game.mc());
        Object.assign(game, { mouthOpen: false, playerInvincible: false, cameraLocked: false, disableExit: false });
        if(game.hasPuffle == true) {
            setupPuffle(game, game.mc());
        }

        game.completeC3 = false;
        return;
    }

    if(game.treasure >= game.shippartsNeeded) {
        return;
    }

    endGame(scene, root, game.treasure > 0 ? "ok" : "bad");
}

function exitButton(scene, clip) {
    const root = scene.movie.root;
    const game = root.vars;
    if(game.disableExit == true) {
        return;
    }

    if(root.frame != 4) {
        game.getCoins();
        root.gotoAndStop("gameover");
        clip.parent.parent.parent.gotoAndStop("hide");

        return;
    }

    deleteGameplay(scene, root);
    game.hudSetting = "show";
    root.gotoAndStop("levelSelect");
    clip.parent.parent.parent.gotoAndStop("hide");
}

function setQuality(scene, clip, mode) {
    scene.movie.root.vars.qualityMode = mode;
    clip.parent.gotoAndStop(mode);
}

function createButtons(scene) {
    return {
        exit: { release: (clip) => exitButton(scene, clip) },
        lowQuality: { release: (clip) => setQuality(scene, clip, "low") },
        highQuality: { release: (clip) => setQuality(scene, clip, "high") },
        collectCoins: { release: () => scene.movie.root.vars.getCoins() },
        playAgain: {
            release: () => {
                scene.movie.root.vars.lives = 2;
                scene.movie.root.gotoAndStop("levelSelect");
            }
        },
        startLevel: {
            press: (clip) => clip.parent.gotoAndStop("loadlevel" + scene.movie.root.vars.levelNum)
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
        "preloader:1": (clip) => clip.stop(),
        "preloader:2": (clip) => preloadLevel(scene, clip, 1),
        "preloader:3": (clip) => preloadLevel(scene, clip, 2),
        "level1:1": (clip) => Object.assign(clip.vars, structuredClone(scene.ui.maps.level1)),
        "level2:1": (clip) => Object.assign(clip.vars, structuredClone(scene.ui.maps.level2)),
        ...SPRITE_FRAMES,
        ...menuFrames(scene),
        ...CLAM_WATERS_FRAMES,
        ...SODA_SEAS_FRAMES,
        ...CRATER_FRAMES
    };
}

export function startGame(scene, movieHolder) {
    startMovie(scene, movieHolder, {
        frames: createFrames(scene),
        buttons: createButtons(scene),
        playSound: (sound) => playSound(scene, sound)
    }, { names: symbols, rootVars: createRootVars(scene) });
}
