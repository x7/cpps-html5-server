import { getLocaleText, resolvePath } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { ROOM_IDS } from "./pufflelaunchGame.js";
import { random } from "./pufflelaunchHelper.js";
import { PUFFLE_COLORS } from "./pufflelaunchProgress.js";

export const OPS = {
    call: (clip, path, chain, method, values) => findObject(clip, path, chain)?.[method]?.(...values),
    set: (clip, path, chain, field, value) => {
        const target = findObject(clip, path, chain);
        if(target != null) {
            target[field] = value;
        }
    },
    setVar: (clip, name, value) => {
        clip.vars[name] = value;
    },
    inherit: (clip, name) => {
        clip.vars[name] = clip.parent?.vars[name];
    },
    removeClip: (clip, path) => resolvePath(clip, path).remove()
};

export function createFrameScripts(scene) {
    const game = () => scene.gameState;
    const shapeStill = (clip) => {
        const master = resolvePath(clip, "_parent._parent")?.vars.master;
        clip.parent.gotoAndStop(master?.shape + "still");
    };

    const fallOr = (other) => (clip) => {
        clip.parent?.gotoAndStop(clip.parent?.vars.goingDown === true ? "freefall" : other);
    };

    const bestTime = (clip) => {
        const owner = resolvePath(clip, "_parent._parent._parent");
        clip.child("gameBestTimetxt")?.setText(owner?.vars.gameBestTime ?? "");
    };

    return {
        "game:1": () => game().init(),
        "game:2": () => game().begin(),
        "game:4": () => game().titleScreen(),
        "game:5": () => game().levelSelect(),
        "game:6": () => game().gameplay(),
        "gravityBossInverts:12": (clip) => {
            resolvePath(clip, "_parent._parent._parent")?.vars.master?.bumpGravityBox(clip.child("box"));
        },
        "gravityBossFalls:28": fallOr("normal"),
        "runnerBossHit:28": fallOr("leaving"),
        "magnetBossHit:28": fallOr("normal"),
        "squareToCircle:12": shapeStill,
        "circleToTriangle:9": shapeStill,
        "triangleToSquare:11": shapeStill,
        "menus:1": (clip) => clip.stop(),
        "menus:2": (clip) => titleFrame(scene, clip),
        "menus:3": (clip) => cutsceneFrame(scene, clip),
        "menus:4": (clip) => levelSelectFrame(scene, clip),
        "turboSwitch:1": (clip) => clip.stop(),
        "cutsceneCannon:36": (clip) => clip.child("blur")?.gotoAndStop(game().playerColor),
        "rewardBlueprint:7": bestTime,
        "rewardBlueprint:8": bestTime,
        "rewardBlueprint:9": bestTime,
        "rewardBlueprint:10": bestTime,
        "rewardBlueprint:11": bestTime
    };
}

function launchLocation(game) {
    return ROOM_IDS[game.roomId] ?? "igloo";
}

function titleFrame(scene, clip) {
    const game = scene.gameState;
    const art = clip.child("art");
    art.vars.game = game;
    art.child("bg")?.gotoAndStop(launchLocation(game));
    clip.vars.superCannon = game.cannonId === 684;
    if(clip.vars.superCannon) {
        art?.child("cannon")?.gotoAndStop("super");
    }

    const puffles = game.puffles.filter((puffle) => puffle.typeID !== 10);
    if(puffles.length === 0) {
        game.playerColor = "red";
        clip.gotoAndStop("cutscene");

        return;
    }

    puffles.forEach((puffle, index) => {
        clip.vars["puffle" + index + "Name"] = puffle.name;
        clip.vars["puffle" + index + "IDN"] = puffle.id;
        showPuffle(art, index, puffle);
    });
}

function showPuffle(art, index, puffle) {
    const colour = PUFFLE_COLORS[puffle.typeID] ?? "red";
    const slot = art.child("puffle" + index);
    if(slot == null) {
        return;
    }

    slot.gotoAndStop(colour);
    slot.child("art")?.gotoAndStop(2);
    slot.child("art.art")?.gotoAndStop(random(2) + 1);
    slot.vars.idN = index;
    slot.vars.colour = colour;
}

function cutsceneFrame(scene, clip) {
    const game = scene.gameState;
    clip.child("cutscene.cannon.puffle")?.gotoAndStop(game.playerColor);
    clip.child("cutscene.bg")?.gotoAndStop(launchLocation(game));
    if(clip.vars.superCannon === true) {
        clip.child("cutscene.cannon.cannon")?.gotoAndStop("super");
    }

    clip.child("QAModeSwitch")?.remove();
}

function levelSelectFrame(scene, clip) {
    const game = scene.gameState;
    const art = clip.child("art");
    clip.onEnterFrame = () => game.menusObj?.update();
    for(let area = 1; area <= 3; area++) {
        art.child("area" + area + "txt").setText(getLocaleText("txt_area" + area));
    }

    art.child("logoHolder").load("logo");
    art.vars.game = game;
    game.playMusic("gameplay");
    game.menusObj.setup(game.areaNum, game.levelJustCompleted);
}

export function createButtonActions(scene) {
    const game = () => scene.gameState;
    const menus = () => scene.gameState.menusObj;
    const openArea = (number) => ({ press: () => menus().setup(number, false) });

    return {
        quitLevel: { release: () => game().gotoAndStop("menus") },
        closePopup: { press: () => menus().finishSetup() },
        turboOn: { press: () => menus().switchTurbo(true) },
        turboOff: { press: () => menus().switchTurbo(false) },
        rewardBar: {
            rollOver: () => {
                menus().rewardBarIconOver = true;
            },
            rollOut: () => {
                menus().rewardBarIconOver = false;
            }
        },
        firstArea: openArea(1),
        secondArea: openArea(2),
        thirdArea: openArea(3),
        puffle: {
            press: (clip) => clip.parent.child("art.art.art")?.gotoAndStop("press"),
            release: (clip) => {
                game().playerColor = clip.parent.vars.colour;
                game().hud.child("menus").gotoAndStop("cutscene");
            },
            rollOver: (clip) => {
                const timeline = clip.parent;
                const menusClip = game().hud.child("menus");
                timeline.child("art.art.art")?.gotoAndStop("still");
                timeline.child("art.art.art")?.gotoAndStop("over");
                menusClip.vars.puffleName = menusClip.vars["puffle" + timeline.vars.idN + "Name"];
                menusClip.vars.puffleIDN = menusClip.vars["puffle" + timeline.vars.idN + "IDN"];
            }
        },
        leaveGame: { release: () => game().sendGameOver() }
    };
}

function findObject(clip, path, chain) {
    return chain.split(".").reduce((target, name) => target?.[name], resolvePath(clip, path)?.vars);
}
