import { findNamedChild, random } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { addBombTile } from "./bitsandboltsTiles.js";
import { attachClip, child, watchClip } from "./bitsandboltsHelper.js";
import { showSign } from "./bitsandboltsPlay.js";

const SLEEP_DELAY = 5000;
const LEVER_PULL = "LeverPull";
const WORRIED = "Worried";
const BIG_CHEER = "Celebrate2";
const AMBIENT_OFF = "AmbientOFF";
const AMBIENT_ON = "AmbientON";
const GEAR_STATES = ["Normal", "Fast", "Fastest"];
const BOT_SPEED = 3;

const BOTS = [
    { name: "MULTIPLEBOT_Full", mult: 2, x: -73, y: 8, stop: 96, gone: 210, parts: 4 },
    { name: "MULTIPLEBOT_Full", mult: 3, x: -73, y: 8, stop: 96, gone: 210, parts: 4 },
    { name: "MULTIPLEBOT_Full", mult: 4, x: -73, y: 8, stop: 96, gone: 210, parts: 4 },
    { name: "Cannon_Bot", x: -68, y: -4, stop: 92, gone: 230, parts: 3 },
    { name: "ODDBOT_Full", x: -107, y: 35, stop: 82, gone: 242, parts: 3 },
    { name: "MULTIPLEBOT_Full", mult: 5, x: -73, y: 8, stop: 96, gone: 210, parts: 4 },
    { name: "MULTIPLEBOT_Full", mult: 6, x: -73, y: 8, stop: 96, gone: 210, parts: 4 },
    { name: "PRIMEBOT_Full", x: -87, y: 23, stop: 63, gone: 210, parts: 5 }
];

export function createMachines(game, holder) {
    const outfeedClip = attachClip(holder, "outfeed", 538, 250);
    game.outfeed = { clip: outfeedClip, bot: null, partCount: 0, speed: 0, dispose: false, whichBot: 0, lastBot: -1, whichBomb: 0, botType: 0, highestBot: 0 };

    const machineClip = attachClip(holder, "machine", 64, 51);
    game.machine = { pipes: child(machineClip, "machineholder.pipes"), state: "Normal" };
    setPipes(game, "Normal");

    game.earl = { clip: attachClip(holder, "EARL_Platform", -94, 158), state: AMBIENT_OFF, busy: false, lastTime: NaN, queue: [] };
    wakeUp(game);

    game.gear = { clip: attachClip(holder, "FG_GEAR_Full", -125, 349), state: "Normal" };
    setGear(game, "Normal");
}

function setPipes(game, state) {
    game.machine.state = state;
    game.machine.pipes.gotoAndStop(state);
}

function setGear(game, state) {
    game.gear.state = state;
    game.gear.clip.gotoAndStop(state);
}

export function showPanic(game, level) {
    setPipes(game, level > 0 ? "Fast" : "Normal");
    if(level > 0) {
        worry(game);
    }

    if(level === 0) {
        stopWorrying(game);
    }

    setGear(game, GEAR_STATES[level]);
}

export function pauseMachines(game) {
    game.gear.clip.gotoAndStop("off");
    game.machine.pipes.gotoAndStop("Still");
    game.earl.busy = true;
}

export function resumeMachines(game) {
    game.gear.clip.gotoAndStop(game.gear.state);
    game.machine.pipes.gotoAndStop(game.machine.state);
    game.earl.busy = false;
}

export function updateEarl(game) {
    const { earl } = game;
    if(earl.lastTime + SLEEP_DELAY < game.time && !earl.busy) {
        sleep(game);
    }
}

function playEarl(game, state) {
    const { earl } = game;
    earl.state = state;
    earl.busy = true;
    earl.clip.gotoAndStop(state);
    watchClip(game, earl.clip, () => earlReady(game));
}

function earlReady(game) {
    const bot = findNamedChild(game.earl.clip, "bot");
    if(bot != null) {
        watchClip(game, bot, () => earlDone(game));
        return;
    }

    earlDone(game);
}

function earlDone(game) {
    const { earl } = game;
    earl.busy = false;
    earl.lastTime = game.time;
    if(earl.queue.length === 0) {
        return;
    }

    const state = earl.queue.pop();
    if(state === WORRIED) {
        worry(game);
    }

    if(state === BIG_CHEER) {
        cheer(game);
    }

    earl.busy = true;
}

export function earlSensed(game) {
    const { earl } = game;
    earl.lastTime = game.time;
    if(!earl.busy && earl.state === AMBIENT_OFF) {
        wakeUp(game);
    }
}

function queueState(game, state) {
    const { earl } = game;
    if(!earl.busy && earl.state !== AMBIENT_OFF) {
        return false;
    }

    earl.queue.push(state);
    if(!earl.busy) {
        wakeUp(game);
    }

    return true;
}

export function cheer(game) {
    if(!queueState(game, BIG_CHEER)) {
        playEarl(game, BIG_CHEER);
    }
}

function worry(game) {
    if(queueState(game, WORRIED)) {
        return;
    }

    const { earl } = game;
    earl.state = WORRIED;
    earl.busy = false;
    earl.clip.gotoAndStop(WORRIED);
}

function stopWorrying(game) {
    if(game.earl.state === WORRIED) {
        playEarl(game, AMBIENT_OFF);
    }
}

function sleep(game) {
    if(game.earl.state !== AMBIENT_OFF) {
        playEarl(game, AMBIENT_OFF);
    }
}

function wakeUp(game) {
    const { earl } = game;
    if(earl.state === AMBIENT_OFF && !earl.busy) {
        playEarl(game, AMBIENT_ON);
    }
}

export function pullLever(game) {
    const { earl } = game;
    earl.state = LEVER_PULL;
    earl.busy = true;
    startLever(game);
    earl.queue = [];
}

function startLever(game) {
    const { clip } = game.earl;
    if(clip.frame === 1) {
        findNamedChild(clip, "bot")?.gotoAndPlay(1);
        earlReady(game);

        return;
    }

    clip.gotoAndStop(LEVER_PULL);
    watchClip(game, clip, () => earlReady(game));
}

export function setBotType(game, botType) {
    game.outfeed.botType = botType;
}

export function updateOutfeed(game) {
    const { outfeed } = game;
    if(outfeed.speed <= 0 || outfeed.bot == null) {
        return;
    }

    const bot = BOTS[outfeed.whichBot];
    if(!outfeed.dispose) {
        outfeed.bot.gotoAndStop("Segment1");
    }

    outfeed.bot.x += outfeed.speed;
    if(outfeed.bot.x < (outfeed.dispose ? bot.gone : bot.stop)) {
        return;
    }

    outfeed.speed = 0;
    if(outfeed.dispose) {
        botGone(game);
        return;
    }

    setOutfeed(game, "Off", "Still", "Close");
}

function setOutfeed(game, light, conveyor, gate) {
    const { clip } = game.outfeed;
    if(light != null) {
        child(clip, "light").gotoAndStop(light);
    }

    if(conveyor != null) {
        child(clip, "conveyor").gotoAndStop(conveyor);
    }

    if(gate != null) {
        child(clip, "gate").gotoAndStop(gate);
    }
}

function showMultiple(outfeed, botIndex) {
    const bot = BOTS[botIndex];
    if(bot.mult != null) {
        child(outfeed.bot, "art.multiple")?.gotoAndStop(bot.mult - 1);
    }
}

function newBot(game) {
    const { outfeed } = game;
    const bot = BOTS[outfeed.whichBot];
    outfeed.bot = attachClip(outfeed.clip, bot.name, bot.x, bot.y);
    outfeed.partCount = 1;
    outfeed.bot.gotoAndStop("Segment1");
    if(bot.mult != null) {
        watchClip(game, outfeed.bot, () => showMultiple(outfeed, outfeed.whichBot));
    }

    setOutfeed(game, "Blink", "On", "Open");
    outfeed.speed = BOT_SPEED;
}

export function addPart(game) {
    const { outfeed } = game;
    if(outfeed.bot == null) {
        newBot(game);
        return;
    }

    outfeed.partCount++;
    setOutfeed(game, "Blink", null, "Open");

    const gate = child(outfeed.clip, "gate");
    watchClip(game, gate, () => watchClip(game, child(gate, "art"), () => openGate(game)));
}

function openGate(game) {
    const { outfeed } = game;
    if(outfeed.bot == null) {
        return;
    }

    outfeed.bot.gotoAndStop("Segment" + outfeed.partCount);
    watchClip(game, outfeed.bot, () => partAdded(game));
}

function partAdded(game) {
    const { outfeed } = game;
    const art = child(outfeed.bot, "art");
    watchClip(game, art, () => setOutfeed(game, "Off", null, "Close"));
    showMultiple(outfeed, outfeed.whichBot);
    if(outfeed.partCount !== BOTS[outfeed.whichBot].parts) {
        return;
    }

    outfeed.whichBomb = outfeed.whichBot;
    watchClip(game, art, () => fireBomb(game));
    outfeed.highestBot = Math.max(outfeed.highestBot, outfeed.whichBot);
    outfeed.lastBot = outfeed.whichBot;
    outfeed.whichBot = pickNextBot(outfeed);
    showSign(game);
}

function pickNextBot({ highestBot, botType }) {
    if(highestBot < botType) {
        return highestBot + 1;
    }

    let next = botType;
    while(botType > 0 && next === botType) {
        next = random(highestBot);
    }

    return next;
}

function fireBomb(game) {
    const { outfeed } = game;
    addBombTile(game, outfeed.whichBomb + 1);
    outfeed.bot.gotoAndStop("Ambient");
    watchClip(game, outfeed.bot, () => {
        outfeed.dispose = true;
        setOutfeed(game, null, "On", null);
        outfeed.speed = BOT_SPEED;
        showMultiple(outfeed, outfeed.lastBot);
    });
}

function botGone(game) {
    const { outfeed } = game;
    setOutfeed(game, null, "Still", null);
    outfeed.partCount = 0;
    outfeed.bot.remove();
    outfeed.bot = null;
    outfeed.dispose = false;
}
