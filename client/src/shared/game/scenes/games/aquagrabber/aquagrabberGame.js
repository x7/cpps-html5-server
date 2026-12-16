import clamWaters from "../../../gamedata/games/aquagrabber/clamWaters.json";
import movieNames from "../../../gamedata/games/aquagrabber/movieNames.json";
import sodaSeas from "../../../gamedata/games/aquagrabber/sodaSeas.json";
import { loadGroups, playMusic, startMovie, stopMusic } from "../movie/movieGameHelper.js";
import { random } from "../movie/moviePlayer.js";
import { CLAM_WATERS_FRAMES, startCaveController } from "./aquagrabberClamWaters.js";
import { bubbleFound, startGameplay } from "./aquagrabberEngine.js";
import { STAMPS, addSFX, playSound, stopAllSounds, stopSFX } from "./aquagrabberHelper.js";
import { hurtPlayer } from "./aquagrabberMap.js";
import { MENU_BUTTONS, MENU_FRAMES } from "./aquagrabberMenus.js";
import { addPuffleCalls, setupPuffle } from "./aquagrabberPuffle.js";
import { SODA_SEAS_FRAMES, startSodaCaveController } from "./aquagrabberSodaSeas.js";
import { CRATER_FRAMES, SPRITE_FRAMES } from "./aquagrabberSprites.js";
import { updateFloodGraphics } from "./aquagrabberSub.js";

const LEVELS = {
    1: clamWaters,
    2: sodaSeas
};

const PLANT_FRAMES = ["starfish", "shellfish", "seaweed", "anemones", "coral", "doorUp", "doorRight", "doorLeft", "doorDown", "tallAnemones", "windy"];
const FOREGROUND_DEPTH = 3001;
const CAVES = { 1: startCaveController, 2: startSodaCaveController };

function createLevelClips(world, level) {
    world.createEmpty("tiles_mc", 1);
    world.createEmpty("hazards_mc", 2);
    world.createEmpty("creatures", 3);
    world.createEmpty("fg_mc", FOREGROUND_DEPTH);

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
        return object.name === "clam_big_front" ? FOREGROUND_DEPTH - 2 : FOREGROUND_DEPTH + 2;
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

function setupPlants(world, level) {
    for(const plant of level.plants) {
        const clip = world.child(plant.name);
        clip.vars.plantType = PLANT_FRAMES.indexOf(plant.kind) + 1;
        clip.gotoAndStop("show");
        clip.vars.stateN = 1;
        clip.vars.thread = plant.kind === "tallAnemones" ? 4 : Math.min(clip.vars.plantType, 5);
    }

    const windyPlants = level.plants.filter(({ kind }) => kind === "windy");
    windyPlants.forEach((plant, position) => {
        world.child(plant.name).vars.idN = position + 1;
    });
}

function createRootVars(scene) {
    const game = {};
    const root = () => scene.movie.root;
    Object.assign(game, {
        mc: () => root().child("mc"),
        bg: () => root().child("bg_mc"),
        hurtPlayer: () => hurtPlayer(scene, game),
        addSFX: (name, loops, volume, delay) => addSFX(scene, name, loops, volume, delay),
        stopSFX: (name) => stopSFX(scene, name),
        stopAllSounds: () => stopAllSounds(scene),
        updatefloodgraphics: () => updateFloodGraphics(game, game.mc()?.child("sub")),
        bubbleFound: (bubble) => bubbleFound(game, bubble),
        sendStamp: (id) => scene.sendStamp(id),
        detectAchievement: (id) => {
            if(game["achievement" + id + "Done"] == false) {
                game["achievement" + id + "Done"] = true;
                scene.sendStamp(id);
            }
        },
        playerReset: () => playerReset(scene, root()),
        deleteGameplay: () => deleteGameplay(scene, root()),
        loadLevel1: () => loadLevel(root(), 1),
        loadLevel2: () => loadLevel(root(), 2),
        getCoins: () => scene.sendGameOver(game.coins ?? 0)
    });
    addPuffleCalls(game, game.mc);

    return game;
}

function firstFrame(root) {
    root.stop();
    for(const id of Object.values(STAMPS)) {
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
        shipparts: level.shipparts,
        shippartsNeeded: level.shippartsNeeded,
        netX: level.net.x,
        netY: level.net.y
    });
    if(levelNumber == 1) {
        game.whitepearlsfound = 0;
    }

    const sea = game.bg().child("seaGradient");
    sea.gotoAndStop(game.levelNum);
    sea.child("sea").gotoAndStop(1);
    root.child("preloader_mc")?.gotoAndStop("loadlevel" + game.levelNum);
}

function loadLevelClips(root, levelNumber) {
    const game = root.vars;
    const level = LEVELS[levelNumber];
    const world = game.mc();
    loadLevelArt(world, level);
    CAVES[levelNumber](world.child("bgController"));
}

function setPart(world, index, frame) {
    const part = world.child("shippart" + index);
    part.gotoAndStop(frame);
    Object.assign(part.vars, { partN: index, collected: false, pauseMode: true, popped: false });
}

function finishClamWaters(game, world) {
    setPart(world, 1, 1);
    setPart(world, 2, 2);
    const creatures = world.child("creatures");
    creatures.child("fluffy").gotoAndStop("show");
    const back = creatures.child("clam_big_back");
    back.gotoAndStop("back");
    back.vars.clamPart = "back";
    const front = world.child("clam_big_front");
    front.gotoAndStop("front");
    front.vars.clamPart = "front";
    for(let i = 1; i <= 5; i++) {
        creatures.child("clam_small" + i).gotoAndStop("show");
    }

    creatures.child("clam_small" + (random(5) + 1)).vars.blackPearl = true;
    world.child("crater1").vars.popTime = 60;
}

function finishSodaSeas(game, world) {
    for(let i = 1; i <= 5; i++) {
        setPart(world, i, 1);
    }

    setPart(world, 6, 2);
    world.child("shippart6").vars.trapSet = false;
    const worm = world.child("shippart7");
    worm.gotoAndStop(3);
    worm.child("art").gotoAndStop("hide");
    Object.assign(worm.vars, { partN: 7, collected: false, pauseMode: true, popped: false, definition: "worm" });
    setupPlants(world, LEVELS[2]);
    finishSodaCreatures(world.child("creatures"), world);
}

function finishSodaCreatures(creatures, world) {
    const names = ["puffy", "puffy2", "puffy3", "puffy4", "puffy5", "puffy6"];
    names.forEach((name, index) => {
        creatures.child(name).vars.inOrbit = index >= 4;
    });
    for(const name of names) {
        creatures.child(name).gotoAndStop("show");
    }

    creatures.child("grandpuffy").gotoAndStop("hide");
    world.child("grandbubbles").gotoAndStop("hidebubbles");
    creatures.child("crabby").gotoAndStop("hide");
    creatures.child("crabbyhouse").gotoAndStop("househide");
    creatures.child("treasurepile.art").gotoAndStop(100);
}

const FINISH = { 1: finishClamWaters, 2: finishSodaSeas };

function finishedLoading(scene, root, preloader, levelNumber) {
    const game = root.vars;
    FINISH[levelNumber](game, game.mc());
    playMusic(scene, LEVELS[levelNumber].music);
    root.child("art").remove();
    root.gotoAndStop("game");
    preloader.gotoAndStop(1);
}

function preloadLevel(scene, levelNumber) {
    return (clip) => {
        clip.stop();
        const root = scene.movie.root;
        const game = root.vars;
        const level = LEVELS[levelNumber];
        Object.assign(game, { completeC2: false, completeC3: true, timeLimit: level.timeLimit, completeC4: level.timeLimit });
        loadLevelClips(root, levelNumber);
        loadGroups(scene, [level.tiles], () => {});
        const started = performance.now();
        clip.onEnterFrame = () => {
            if(performance.now() > started + 5000) {
                clip.onEnterFrame = null;
                finishedLoading(scene, root, clip, levelNumber);
            }
        };
    };
}

function levelMaps(scene, name) {
    return (clip) => {
        Object.assign(clip.vars, structuredClone(scene.ui.maps[name]));
    };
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
    sub?.child("jaw")?.gotoAndStop("still");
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
        clip.parent?.parent?.parent.gotoAndStop("hide");
        return;
    }

    deleteGameplay(scene, root);
    game.hudSetting = "show";
    root.gotoAndStop("levelSelect");
    clip.parent?.parent?.parent.gotoAndStop("hide");
}

function qualityButton(scene, mode) {
    return (clip) => {
        scene.movie.root.vars.qualityMode = mode;
        clip.parent.gotoAndStop(mode);
    };
}

function createButtons(scene) {
    return {
        exit: { release: (clip) => exitButton(scene, clip) },
        lowQuality: { release: qualityButton(scene, "low") },
        highQuality: { release: qualityButton(scene, "high") },
        collectCoins: { release: () => scene.movie.root.vars.getCoins() },
        playAgain: {
            release: () => {
                scene.movie.root.vars.lives = 2;
                scene.movie.root?.gotoAndStop("levelSelect");
            }
        },
        startLevel: {
            press: (clip) => clip.parent?.gotoAndStop("loadlevel" + scene.movie.root.vars.levelNum)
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
        "preloader:2": preloadLevel(scene, 1),
        "preloader:3": preloadLevel(scene, 2),
        "level1:1": levelMaps(scene, "level1"),
        "level2:1": levelMaps(scene, "level2"),
        ...SPRITE_FRAMES,
        ...MENU_FRAMES(scene),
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
    }, { names: movieNames, rootVars: createRootVars(scene) });
}
