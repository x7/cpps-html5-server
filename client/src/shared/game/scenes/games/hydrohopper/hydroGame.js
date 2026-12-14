import { mc, playSound } from "./hydroHelper.js";
import { duplicateMovieClip, removeMovieClip, setDepth, drawLine, localToGlobal, globalToLocal } from "./hydroClip.js";

const LEVELS = [
    null,
    { numHazards: 2, totalHazards: 20, randomHazards: 10, extraLife: false },
    { numHazards: 3, totalHazards: 45, randomHazards: 12, extraLife: true },
    { numHazards: 4, totalHazards: 60, randomHazards: 14, extraLife: true },
    { numHazards: 6, totalHazards: 90, randomHazards: 16, extraLife: true },
    { numHazards: 8, totalHazards: 120, randomHazards: 18, extraLife: true },
    { numHazards: 10, totalHazards: 150, randomHazards: 18, extraLife: true },
    { numHazards: 12, totalHazards: 180, randomHazards: 18, extraLife: true },
    { numHazards: 14, totalHazards: 210, randomHazards: 18, extraLife: true },
    { numHazards: 16, totalHazards: 240, randomHazards: 18, extraLife: true },
    { numHazards: 18, totalHazards: 270, randomHazards: 18, extraLife: true },
    { numHazards: 20, totalHazards: 300, randomHazards: 18, extraLife: true },
    { numHazards: 25, totalHazards: 375, randomHazards: 18, extraLife: true },
    { numHazards: 30, totalHazards: 450, randomHazards: 18, extraLife: true },
    { numHazards: 35, totalHazards: 525, randomHazards: 18, extraLife: true },
    { numHazards: 40, totalHazards: 600, randomHazards: 18, extraLife: true },
    { numHazards: 50, totalHazards: 750, randomHazards: 18, extraLife: true }
];

// hand item -> art frame and jump points
const GEAR = {
    711: { frame: 2, jumpPoint: 20, isTube: false },
    712: { frame: 3, jumpPoint: 20, isTube: false }
};

const TUBE = { frame: 1, jumpPoint: 10, isTube: true };

const LIVES_FRAMES = { 4: 1, 3: 2, 2: 3, 1: 4, 0: 4 };

export function createHydro() {
    return { myGame: null, myPlayer: null, myLevel: null, myHazards: [], mainMC: null, game: null, listening: false };
}

export function endGame(scene) {
    const hydro = scene.gameState.hydro;
    hydro.listening = false;
    scene.sendGameOver(hydro.myGame?.currentScore ?? 0);
}

export function startGame(scene, mainMC) {
    const hydro = scene.gameState.hydro;
    hydro.mainMC = mainMC;
    hydro.game = mc(mainMC, "game");
    hydro.myPlayer = { isJumping: false, isCrashed: false, isInvincible: false, invincibleCounter: 0 };
    if(hydro.myGame == null) {
        hydro.myGame = { currentLevel: 1, currentScore: 0, currentLives: 4 };
    }

    const myGame = hydro.myGame;
    const gear = GEAR[scene.getHandItem()] ?? TUBE;
    myGame.missPoint = 1;
    myGame.jumpPoint = gear.jumpPoint;
    myGame.isTube = gear.isTube;
    mc(hydro.game, "player.art").gotoAndStop(gear.frame);
    mc(hydro.game, "crash_mc").gotoAndStop(gear.frame);

    myGame.frameCounter = 0;
    myGame.hazardCounter = 0;
    hydro.myLevel = LEVELS[Math.min(myGame.currentLevel, 16)];
    hydro.myHazards = [];

    mainMC.onEnterFrame = () => enterFrameLoop(scene);
    hydro.listening = true;

    const game = hydro.game;
    setDepth(mc(game, "water"), 1000);
    setDepth(mc(game, "wake"), 1001);
    setDepth(mc(game, "crash_mc"), 1000000);
    setDepth(mc(game, "player"), 10000);
    updateDepth(mc(game, "player"), 300, 1998);
    updateDepth(mc(game, "boat"), 140, 1999);
    updatePlayer(scene);
    updateScore(scene);
    updateLevel(scene);
    updateLives(scene);
}

export function stopGame(scene) {
    const hydro = scene.gameState.hydro;
    if(hydro.mainMC != null) {
        hydro.mainMC.onEnterFrame = null;
    }

    hydro.listening = false;
}

export function jump(scene) {
    const hydro = scene.gameState.hydro;
    if(hydro.myPlayer.isCrashed || hydro.myPlayer.isJumping) {
        return;
    }

    playSound(scene, "jump_sound");
    hydro.myPlayer.isJumping = true;
    mc(hydro.game, "player.art.penguin").gotoAndPlay("Jump");
}

export function jumpDone(scene) {
    playSound(scene, "splash_sound");
    scene.gameState.hydro.myPlayer.isJumping = false;
}

function enterFrameLoop(scene) {
    const hydro = scene.gameState.hydro;
    const myPlayer = hydro.myPlayer;
    updateRope(scene);
    updateWake(scene);
    updateHazards(scene);
    updateScore(scene);

    tickSpawner(scene);

    if(myPlayer.invincibleCounter > 0) {
        myPlayer.isInvincible = true;
        myPlayer.invincibleCounter--;

        return;
    }

    if(myPlayer.isInvincible) {
        mc(hydro.game, "player.art.penguin").gotoAndStop(1);
        myPlayer.isInvincible = false;
        myPlayer.invincibleCounter = 0;
        myPlayer.isCrashed = false;
    }
}

function tickSpawner(scene) {
    const hydro = scene.gameState.hydro;
    const myGame = hydro.myGame;
    if(myGame.frameCounter <= 12) {
        myGame.frameCounter++;
        return;
    }

    if(myGame.hazardCounter < hydro.myLevel.numHazards + 1) {
        newHazard(scene);
    }

    myGame.frameCounter = 0;
}

function updateWake(scene) {
    const hydro = scene.gameState.hydro;
    const art = mc(hydro.game, "player.art");
    const wake = mc(hydro.game, "wake");
    const first = mc(wake, "wake1");
    first.x = art.x;
    first.y = hydro.myPlayer.isJumping ? 400 : art.y;

    for(let i = 30; i > 1; i--) {
        const prev = mc(wake, `wake${i - 1}`);
        const cur = mc(wake, `wake${i}`);
        cur.x = prev.x;
        cur.y = prev.y + 8;
    }
}

function updateRope(scene) {
    const game = scene.gameState.hydro.game;
    const player = mc(game, "player");
    const tube = mc(player, "art.penguin.tube");
    const pos = localToGlobal(mc(player, "art"), tube.x, tube.y);
    drawLine(mc(player, "rope"), pos.x - 380, pos.y - 122, 2);
}

export function updatePlayer(scene) {
    const hydro = scene.gameState.hydro;
    const player = mc(hydro.game, "player");
    if(player.removed) {
        return;
    }

    const mouse = globalToLocal(hydro.game, scene.gameState.mouseX, scene.gameState.mouseY);
    const step = Math.max(0, Math.min(40, Math.round(mouse.x / 10)));
    player.gotoAndStop(step + 2);

    const myPlayer = hydro.myPlayer;
    const art = mc(player, "art");
    myPlayer.x = art.x + player.x;
    myPlayer.y = art.y + player.y;
    myPlayer.tilex1 = Math.floor((myPlayer.x - 20) / 40);
    myPlayer.tilex2 = Math.floor((myPlayer.x + 20) / 40);
    myPlayer.tiley = Math.floor(myPlayer.y / 40);
    updateDepth(player, myPlayer.y, 1999);
}

function updateHazards(scene) {
    const hydro = scene.gameState.hydro;

    // for..in walks the array backwards in AS2
    const list = hydro.myHazards.slice().reverse();
    for(const hazard of list) {
        if(hazard.vars.isPlay) {
            checkHazard(scene, hazard);
        }
    }
}

function checkHazard(scene, hazard) {
    const hydro = scene.gameState.hydro;
    const hx = hazard.x;
    const hy = mc(hazard, "item.art").y + hazard.y;
    updateDepth(hazard, hy, hazard.vars.id);

    const tileX = Math.floor(hx / 40);
    const tileY = Math.floor(hy / 40);
    const touching = tileY === hydro.myPlayer.tiley && (tileX === hydro.myPlayer.tilex1 || tileX === hydro.myPlayer.tilex2);
    if(touching && !hazard.vars.isScored) {
        hitHazard(scene, hazard);
    }

    if(tileY > 8 && !hazard.vars.isScored) {
        hydro.myGame.currentScore += hydro.myGame.missPoint;
        hazard.vars.isScored = true;
    }
}

function hitHazard(scene, hazard) {
    const hydro = scene.gameState.hydro;
    const myGame = hydro.myGame;
    const myPlayer = hydro.myPlayer;
    if(hazard.vars.isExtraLife) {
        if(myGame.currentLives < 4) {
            playSound(scene, "bonus_sound");
            myGame.currentLives++;
            updateLives(scene);
        }

        hazard.vars.isScored = true;
        removeHazard(scene, hazard);

        return;
    }

    if(myPlayer.isJumping && !hazard.vars.isBuoy) {
        playSound(scene, "score_sound");
        mc(hydro.game, "boat").gotoAndPlay("Score");
        myGame.currentScore += myGame.jumpPoint;
        hazard.vars.isScored = true;

        return;
    }

    if(!myPlayer.isInvincible && !myPlayer.isCrashed) {
        crash(scene);
    }
}

// score1/level1 count up one step a frame, the 2 fields hold the zero padding
function countUp(scoreMc, name, target, pad) {
    const field = mc(scoreMc, `${name}1`);
    let value = Number(field.text);
    if(value >= target) {
        return;
    }

    value++;
    field.text = value;
    mc(scoreMc, `${name}2`).text = pad.substr(field.text.length) + value;
}

function updateScore(scene) {
    const hydro = scene.gameState.hydro;
    countUp(mc(hydro.mainMC, "score_mc"), "score", hydro.myGame.currentScore, "000000");
}

function updateLevel(scene) {
    const hydro = scene.gameState.hydro;
    countUp(mc(hydro.mainMC, "score_mc"), "level", hydro.myGame.currentLevel, "00");
}

function crash(scene) {
    const hydro = scene.gameState.hydro;
    const myPlayer = hydro.myPlayer;
    if(myPlayer.isCrashed) {
        return;
    }

    playSound(scene, "crash_sound");
    myPlayer.isCrashed = true;
    myPlayer.isJumping = false;
    mc(hydro.game, "player.art.penguin").gotoAndPlay("Crash");

    const crashMc = mc(hydro.game, "crash_mc");
    crashMc.x = myPlayer.x;
    crashMc.y = myPlayer.y;
    mc(crashMc, "art").gotoAndPlay(2);
    hydro.myGame.currentLives--;
    updateLives(scene);
}

export function crashDone(scene) {
    const hydro = scene.gameState.hydro;
    if(hydro.myGame.currentLives > 0) {
        mc(hydro.game, "player.art.penguin").gotoAndStop("Invincible");
        hydro.myPlayer.invincibleCounter = 24;
        hydro.myPlayer.isCrashed = true;
        hydro.myPlayer.isJumping = false;

        return;
    }

    stopGame(scene);
    hydro.mainMC.gotoAndStop("Game Over");
}

function updateLives(scene) {
    const hydro = scene.gameState.hydro;
    const frame = LIVES_FRAMES[hydro.myGame.currentLives];
    if(frame == null) {
        return;
    }

    mc(hydro.mainMC, "lives_mc").gotoAndStop(frame);
}

function newHazard(scene) {
    const hydro = scene.gameState.hydro;
    const myGame = hydro.myGame;
    if(myGame.hazardCounter >= hydro.myLevel.totalHazards) {
        return;
    }

    const n = myGame.hazardCounter;
    const hazard = duplicateMovieClip(mc(hydro.game, "hazard"), `h${n}`, n);
    const lane = Math.floor(Math.random() * 8) + 1;
    hazard.x = lane * 40 + 20;
    hazard.vars.id = n;
    hazard.vars.isScored = false;
    hazard.vars.isExtraLife = false;
    hazard.vars.isBuoy = false;
    hazard.vars.isPlay = false;
    if(hazard.x > 160 && hazard.x < 240) {
        mc(hydro.game, "boat").gotoAndPlay("Bump");
    }

    let type = Math.floor(Math.random() * hydro.myLevel.randomHazards);
    if(n === 10 && hydro.myLevel.extraLife && myGame.currentLives < 4) {
        hazard.vars.isExtraLife = true;
        type = 25;
    }

    if(type === 10 || type === 11) {
        hazard.vars.isBuoy = true;
    }

    hazard.gotoAndStop(type + 2);
    hydro.myHazards.push(hazard);
    myGame.hazardCounter++;
}

export function removeHazard(scene, hazard) {
    const hydro = scene.gameState.hydro;
    hydro.myHazards = hydro.myHazards.filter((item) => item !== hazard);

    const allSpawned = hydro.myGame.hazardCounter === hydro.myLevel.totalHazards;
    if(allSpawned && hydro.myHazards.length === 0) {
        nextLevel(scene);
    }

    if(!allSpawned) {
        newHazard(scene);
    }

    removeMovieClip(hazard);
}

function nextLevel(scene) {
    const hydro = scene.gameState.hydro;
    stopGame(scene);
    hydro.myGame.currentLevel++;
    hydro.myPlayer.isJumping = false;
    hydro.myPlayer.isCrashed = false;
    hydro.myPlayer.isInvincible = false;
    hydro.myPlayer.invincibleCounter = 0;
    if(hydro.myGame.currentLevel >= 100) {
        hydro.mainMC.gotoAndStop("Game Over");
        return;
    }

    hydro.mainMC.gotoAndPlay("Next Level");
}

function updateDepth(node, y, n) {
    setDepth(node, n + 2000 * y + 1000);
}
