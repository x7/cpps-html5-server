import { state } from "./pufflerescueClips.js";
import { cellCheckpoint, cullArt, onPlayer } from "./pufflerescueTileHelper.js";

const STAGE_COMPLETE = "popup_stagecomplete";

const HOME_RULES = {
    volcanoe: {
        ready: (context) => atHome(context) && hovering(context),
        multiplier: 3,
        stopPlayer: true,
        popup: STAGE_COMPLETE,
        milestones: { 1: "rescue1" }
    },
    temple: {
        ready: atHome,
        multiplier: 10,
        popup: STAGE_COMPLETE,
        milestones: { 1: "rescue1" }
    },
    snow: {
        ready: atHome,
        multiplier: 3,
        popup: STAGE_COMPLETE,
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

    const popup = context.engine.root()?.child("hud")?.attach(rules.popup, "popup", 10);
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
    game.scoreN += (10 + game.pufflePoints) * multiplier;
    game.pufflesSaved++;
    context.engine.showSaved();
    game.pts = `+ ${(10 + game.pufflePoints) * multiplier}`;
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
