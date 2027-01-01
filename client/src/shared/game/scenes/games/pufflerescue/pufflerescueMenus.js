import { loadGroups, releaseGroups, stopAllSounds } from "../movie/movieGameHelper.js";
import { getLocaleText, getTextWidth, random, runQueue } from "../movie/moviePlayer.js";
import { rootClip } from "./pufflerescueGame.js";
import { buildNextLevel } from "./pufflerescueLevel.js";
import { state, cellCheckpoint, cullArt, onPlayer } from "./pufflerescueTileHelper.js";
import { checkMember } from "../../../membership/membership.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

const INTROS = { snow: "iceIntro", temple: "caveIntro", volcanoe: "underwaterIntro" };
export const STYLES = { snow: "skier", temple: "indy", volcanoe: "jet" };
const INTRO_BACKDROPS = { snow: "#309ad3" };

const HOME_RULES = {
    volcanoe: {
        ready: (context) => atHome(context) && hovering(context),
        multiplier: 3,
        stopPlayer: true,
        milestones: { 1: "rescue1" }
    },
    temple: {
        ready: atHome,
        multiplier: 10,
        milestones: { 1: "rescue1" }
    },
    snow: {
        ready: atHome,
        multiplier: 3,
        milestones: { 1: "rescue1", 30: "rescue30", 60: "rescue60" }
    }
};

export const SECRET_EXIT = {
    ready: (context, clip) => onPlayer(context, clip) && hovering(context),
    multiplier: 3,
    glow: true,
    stopPlayer: true,
    popup: "popup_secretEntrance",
    milestones: { 1: "rescue1" },
    after: (context) => {
        if(state(context).secretexitDone === false) {
            context.engine.achievementUnlocked("rescue1", 0, 0);
            context.engine.achievementUnlocked("secretexit", 0, 0);
        }
    }
};

function loadTheme(scene, theme, done) {
    const groups = scene.ui.themeGroups[theme] ?? [];
    loadGroups(scene, groups, () => {
        releaseGroups(scene, scene.ui.commonGroups.concat(groups));
        done();
    });
}

export function showWindow(scene, coins, exitRoom = null, exitSpot = []) {
    const game = scene.gameState;
    if(game.windowShown) {
        return;
    }

    game.windowShown = true;
    scene.sendGameOver(coins, exitRoom, exitSpot);
}

export function handleEndGame(scene) {
    scene.gameState.gameAlreadyEnded = true;
}

export function scaleText(game, target, maxWidth) {
    const width = getTextWidth(target);
    if(width > maxWidth) {
        game.restrictScale = 100 * (maxWidth / width);
        return;
    }

    game.restrictScale = 100;
}

export function menuFrame(scene, clip) {
    const game = scene.gameState;
    clip.stop();
    stopAllSounds(scene);
    setBackdrop(scene);
    game.myPlayerNickname = scene.getPlayerName();
    const hud = clip.createEmpty("hud", 100);
    hud.attach("popup_climateSelection", "popup", 100);
    game.initialSetup = false;
}

export function introFrame(scene, clip) {
    const game = scene.gameState;
    const hud = clip.child("hud");
    const popupIntro = hud.createEmpty("popupIntro", 101);
    const media = INTROS[game.theme];
    setBackdrop(scene, INTRO_BACKDROPS[game.theme]);
    if(media != null) {
        loadTheme(scene, game.theme, () => {
            popupIntro.load(media);
            runQueue(scene.movie);
        });
    }

    const skip = hud.attach("btnskip", "btnskip", 102);
    skip.setPosition(740, 460);
}

export function setBackdrop(scene, color) {
    scene.cameras.main.setBackgroundColor(color ?? scene.ui.background);
}

export function introPopupDone(scene, clip) {
    stopAllSounds(scene);
    clip.parent?.parent?.gotoAndStop("gameplay");
}

export function introLabel(scene, clip) {
    clip.stop();
    localeLabel(scene, clip, 6, "instructions_txt", "instructions_txt", 87);
}

export function localeLabel(scene, clip, depth, field, textId, maxWidth) {
    fitLabel(scene, clip, depth, field, getLocaleText(textId, false), maxWidth);
}

export function fitLabel(scene, clip, depth, field, text, maxWidth) {
    const label = clip.child(field);
    label?.setText(text);
    let host = clip;
    for(let i = 0; i < depth; i++) {
        host = host?.parent;
    }

    if(host !== rootClip(scene)) {
        return;
    }

    scaleText(scene.gameState, label, maxWidth);
    clip.setScale(scene.gameState.restrictScale / 100);
}

export function rescueRating(total) {
    if(total > 29) {
        return "epicRescue_txt";
    }

    if(total > 14) {
        return "amazingRescue_txt";
    }

    if(total > 0) {
        return "greatRescue_txt";
    }

    return "niceTry_txt";
}

export function stageCompleteInfo(scene, clip) {
    const game = scene.gameState;
    clip.stop();
    clip.child("borderart")?.gotoAndStop(game.playerStyle);
    clip.child("puffles")?.gotoAndStop(game.playerStyle);
    clip.child("puffles.art")?.gotoAndStop(game.pufflesSaved);
}

export function gameOverInfo(scene, clip) {
    const game = scene.gameState;
    clip.child("displayScore").setText(String(game.scoreN));
    clip.child("points_txt").setText(getLocaleText("points_txt", false));
    clip.child("borderart").gotoAndStop(game.playerStyle);
    clip.child("puffles").gotoAndStop(game.playerStyle);
    clip.child("puffles.art").gotoAndStop(game.totalPuffles + 1);
}

export function stageCompleteFrame(scene, clip) {
    clip.stop();
    clip.vars.done = false;
    scene.gameState.keyListeners.push(() => {
        clip.vars.done = true;
    });
    clip.onEnterFrame = () => {
        if(clip.vars.done !== true) {
            return;
        }

        buildNextLevel(scene);
        clip.remove();
    };
}

export function hudFrame(scene, clip) {
    clip.child("level_txt").setText(getLocaleText("level_txt", false));
    clip.child("points_txt").setText(getLocaleText("points_txt", false));
    clip.stop();
    clip.child("borderart4").gotoAndStop(scene.gameState.playerStyle);
}

export function climateSelectionFrame(scene, clip) {
    const vars = clip.vars;
    const buttons = clip.child("btnsholder");
    const logo = clip.child("logoHolder");
    const instructionText = clip.child("instructiontxt");
    clip.onEnterFrame = () => menuDrips(clip);
    logo.load("logo");
    clip.stop();
    vars.instructionsUp = false;
    vars.timeN = 30;
    for(const name of ["play1", "play2", "play3"]) {
        const play = buttons.child(name);
        buttons.vars[`${name}GroundX`] = play?.x;
        buttons.vars[`${name}GroundY`] = play?.y;
        buttons.vars[`${name}Down`] = false;
    }

    buttons.vars.instructiontxtGroundX = instructionText.x;
    buttons.vars.instructiontxtGroundY = instructionText.y;
    buttons.vars.instructiontxtDown = false;
    vars.logoGroundX = logo.x;
    vars.logoGroundY = logo.y;
    logo.setScale(0.36);
}

function menuDrips(clip) {
    const vars = clip.vars;
    if(vars.timeN <= 0) {
        vars.timeN = 100;
        drip(clip);

        return;
    }

    vars.timeN--;
    if((vars.timeN === 80 || vars.timeN === 50) && random(2) === 0) {
        drip(clip);
    }
}

function drip(clip) {
    clip.child(`drip${random(6) + 1}`).gotoAndPlay("playsound");
}

export function seaButtonFrame(scene, clip) {
    const vars = clip.vars;
    const play3 = () => clip.child("play3");
    const over = () => {
        play3().y = vars.play3GroundY - 5;
        play3().x = vars.play3GroundX - 2;
    };
    const out = () => {
        play3().y = vars.play3GroundY;
        play3().x = vars.play3GroundX;
    };

    clip.stop();
    vars.isMember = false;
    const sea = clip.child("sea");
    if(sea == null) {
        return;
    }

    sea.onRelease = () => {
        chooseMemberTheme(scene, "volcanoe", "game_rescue_level2");
        over();
        vars.play3Down = false;
    };
    sea.onPress = () => {
        out();
        vars.play3Down = true;
    };
    sea.onRollOver = over;
    sea.onRollOut = out;
}

export function chooseMemberTheme(scene, theme, popup) {
    if(!checkMember(scene, popup)) {
        return;
    }

    chooseTheme(scene, theme);
}

export function chooseTheme(scene, theme) {
    scene.gameState.theme = theme;
    rootClip(scene).gotoAndStop("intro");
}

export function variantMatches(game, when) {
    const checks = {
        goal3: () => game.puffleSavedGoal > 2,
        goal2: () => game.puffleSavedGoal > 1,
        keypin: () => game.hasKeyPin === true,
        rest: () => true
    };

    return checks[when]();
}

function getCountingSpeed(pointsLeft) {
    if(pointsLeft > 200) {
        return 50;
    }

    if(pointsLeft > 100) {
        return 10;
    }

    return pointsLeft > 50 ? 6 : Math.ceil(pointsLeft / 10);
}

export function countScore(game) {
    if(!(game.scoreD < game.scoreN)) {
        return;
    }

    game.scoreD += getCountingSpeed(game.scoreN - game.scoreD);
}

export function showInstructions(scene, clip) {
    const host = clip.parent;
    const popup = host.parent;
    if(popup.vars.instructionsUp === false) {
        popup.vars.instructionsUp = true;
        popup.child("instructionspopup").gotoAndStop("show");
        host.gotoAndStop("hide");
        const logo = popup.child("logoHolder");
        logo.setPosition(148, 88);
        logo.setScale(0.32);
        logo.angle = -5;
    }

    popup.child("instructiontxt").y = host.vars.instructiontxtGroundY;
    host.vars.instructiontxtDown = false;
}

export function hideInstructions(clip) {
    const host = clip.parent;
    const popup = host.parent;
    const logo = popup.child("logoHolder");
    logo.setPosition(popup.vars.logoGroundX, popup.vars.logoGroundY);
    logo.setScale(0.36);
    logo.angle = 0;
    popup.vars.instructionsUp = false;
    const buttons = popup.child("btnsholder");
    buttons.gotoAndStop("show");
    for(const name of ["play1", "play2", "play3"]) {
        buttons.child(name).gotoAndStop(2);
    }

    host.gotoAndStop("hide");
}

export function depositPuffles(context, clip, rules) {
    const game = state(context);
    const player = context.engine.player();
    if(!(game.carryN > 0) || !rules.ready(context, clip)) {
        return;
    }

    const count = game.carryN;
    game.carryN = 0;
    player.child("art.carryon")?.gotoAndStop("empty");
    game.totalPuffles += count;
    rescueMilestone(context, rules.milestones);
    if(rules.glow) {
        context.engine.showGlow();
    }

    game.checkPointX = Math.floor(player?.x / game.tileSize);
    game.checkPointY = Math.floor(player?.y / game.tileSize);
    game.pufflePoints += count;
    const points = (10 + game.pufflePoints) * rules.multiplier * count;
    game.scoreN += points;
    trackEarned("home", points, count);
    game.pts = `+ ${points}`;
    context.engine.showPoints();
    game[`platformSpeed${game.levelN}`] += count;
    if(game.pufflesSaved === game.puffleSavedGoal) {
        finishLevel(context, rules);
    }

    rules.after?.(context);
}

function rescueMilestone(context, milestones) {
    const name = milestones[state(context).totalPuffles];
    if(name != null) {
        context.engine.achievementUnlocked(name);
    }
}

function finishLevel(context, rules) {
    const game = state(context);
    if(rules.stopPlayer) {
        game.playerReady = false;
    }

    game.levelDone = true;
    game[`platformSpeed${game.levelN}`]--;
    if(game[`puffleSavedGoal${game.levelN}`] < 3) {
        game[`puffleSavedGoal${game.levelN}`]++;
    }

    const popup = context.engine.root()?.child("hud")?.attach(rules.popup ?? "popup_stagecomplete", "popup", 10);
    popup.setPosition(380, 240);
}

function atHome(context) {
    const game = state(context);
    const player = context.engine.player();

    return player?.x - game.homeX * game.tileSize === 0 && player?.y - game.homeY * game.tileSize === 0;
}

function hovering(context) {
    const height = state(context).playerPosZ;

    return height > 99 && height < 110;
}

export function homeTile(context, clip, theme) {
    clip.vars.onEnterTile = () => depositPuffles(context, clip, HOME_RULES[theme]);
}

export function pickupPuffle(context, clip, multiplier, checkX, checkY) {
    const game = state(context);
    const player = context.engine.player();
    game.checkPointX = checkX;
    game.checkPointY = checkY;
    game.carryN++;
    player.child("art.carryon")?.gotoAndStop("puffle");
    player.child("art")?.vars.updatePuffle?.();
    const points = (10 + game.pufflePoints) * multiplier;
    game.scoreN += points;
    trackEarned("puffle", points);
    game.pufflesSaved++;
    context.engine.showSaved();
    game.pts = `+ ${points}`;
    context.engine.showPoints();
    game.pufflePoints++;
}

export function groundPuffle(context, clip, rules) {
    cullArt(context, clip, rules.visiblePart);
    if(clip.vars.render !== true || !onPlayer(context, clip)) {
        return;
    }

    if(rules.hover && !hovering(context)) {
        return;
    }

    const [column, row] = cellCheckpoint(context, clip);
    pickupPuffle(context, clip, rules.multiplier, column, row);
    clip.remove();
}
