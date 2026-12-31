import levels from "../../../gamedata/games/hydrohopper/levels.json";
import symbols from "../../../gamedata/games/hydrohopper/symbols.json";
import { getClip } from "../timeline/player/missingClip.js";
import { findButton } from "../timeline/player/timelinePlayer.js";
import { playSound, runButton } from "../timeline/timelineGameHelper.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

const { openInstructions, play, ready } = symbols.buttons;
const SPACE_BUTTONS = [openInstructions, play, ready].map(String);

const FULL_LIVES = 4;

const TUBE = { frame: 1, jumpPoint: 10, isTube: true };
const WAKEBOARDS = {
    711: { name: "Yellow Arrow Wakeboard", frame: 2, jumpPoint: 20, isTube: false },
    712: { name: "Pink Striped Wakeboard", frame: 3, jumpPoint: 20, isTube: false }
};

const measureContext = document.createElement("canvas").getContext("2d");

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
    hydro.game = getClip(mainMC, "game");
    hydro.myPlayer = { isJumping: false, isCrashed: false, isInvincible: false, invincibleCounter: 0 };
    if(hydro.myGame == null) {
        hydro.myGame = { currentLevel: 1, currentScore: 0, currentLives: FULL_LIVES };
    }

    const myGame = hydro.myGame;
    const gear = WAKEBOARDS[scene.getHandItem()] ?? TUBE;
    myGame.missPoint = 1;
    myGame.jumpPoint = gear.jumpPoint;
    myGame.isTube = gear.isTube;
    getClip(hydro.game, "player.art").gotoAndStop(gear.frame);
    getClip(hydro.game, "crash_mc").gotoAndStop(gear.frame);

    myGame.frameCounter = 0;
    myGame.hazardCounter = 0;
    hydro.myLevel = levels[Math.min(myGame.currentLevel, levels.length) - 1];
    hydro.myHazards = [];

    mainMC.onEnterFrame = () => enterFrameLoop(scene);
    hydro.listening = true;

    const game = hydro.game;
    getClip(game, "water").setDepth(1000);
    getClip(game, "wake").setDepth(1001);
    getClip(game, "crash_mc").setDepth(1000000);
    getClip(game, "player").setDepth(10000);
    updateDepth(getClip(game, "player"), 300, 1998);
    updateDepth(getClip(game, "boat"), 140, 1999);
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
    getClip(hydro.game, "player.art.penguin").gotoAndPlay("Jump");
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
        getClip(hydro.game, "player.art.penguin").gotoAndStop(1);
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

    if(myGame.hazardCounter < hydro.myLevel.hazardsAtOnce) {
        newHazard(scene);
    }

    myGame.frameCounter = 0;
}

function updateWake(scene) {
    const hydro = scene.gameState.hydro;
    const art = getClip(hydro.game, "player.art");
    const wake = getClip(hydro.game, "wake");
    const first = getClip(wake, "wake1");
    first.x = art.x;
    first.y = hydro.myPlayer.isJumping ? 400 : art.y;

    for(let i = 30; i > 1; i--) {
        const previous = getClip(wake, `wake${i - 1}`);
        const current = getClip(wake, `wake${i}`);
        current.x = previous.x;
        current.y = previous.y + 8;
    }
}

function updateRope(scene) {
    const game = scene.gameState.hydro.game;
    const player = getClip(game, "player");
    const tube = getClip(player, "art.penguin.tube");
    const position = getClip(player, "art").toScreen(tube.x, tube.y);
    getClip(player, "rope").drawLine(position.x - 380, position.y - 122, 2);
}

export function updatePlayer(scene) {
    const hydro = scene.gameState.hydro;
    const player = getClip(hydro.game, "player");
    if(player.removed) {
        return;
    }

    const mouse = hydro.game.fromScreen(scene.gameState.mouseX, scene.gameState.mouseY);
    const step = Math.max(0, Math.min(40, Math.round(mouse.x / 10)));
    player.gotoAndStop(step + 2);

    const myPlayer = hydro.myPlayer;
    const art = getClip(player, "art");
    myPlayer.x = art.x + player.x;
    myPlayer.y = art.y + player.y;
    myPlayer.tilex1 = Math.floor((myPlayer.x - 20) / 40);
    myPlayer.tilex2 = Math.floor((myPlayer.x + 20) / 40);
    myPlayer.tiley = Math.floor(myPlayer.y / 40);
    updateDepth(player, myPlayer.y, 1999);
}

function updateHazards(scene) {
    const hydro = scene.gameState.hydro;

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
    const hy = getClip(hazard, "item.art").y + hazard.y;
    updateDepth(hazard, hy, hazard.vars.id);

    const tileX = Math.floor(hx / 40);
    const tileY = Math.floor(hy / 40);
    const touching = tileY === hydro.myPlayer.tiley && (tileX === hydro.myPlayer.tilex1 || tileX === hydro.myPlayer.tilex2);
    if(touching && !hazard.vars.isScored) {
        hitHazard(scene, hazard);
    }

    if(tileY > 8 && !hazard.vars.isScored) {
        hydro.myGame.currentScore += hydro.myGame.missPoint;
        trackEarned("miss", hydro.myGame.missPoint);
        hazard.vars.isScored = true;
    }
}

function hitHazard(scene, hazard) {
    const hydro = scene.gameState.hydro;
    const myGame = hydro.myGame;
    const myPlayer = hydro.myPlayer;
    if(hazard.vars.isExtraLife) {
        if(myGame.currentLives < FULL_LIVES) {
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
        getClip(hydro.game, "boat").gotoAndPlay("Score");
        myGame.currentScore += myGame.jumpPoint;
        trackEarned("jump", myGame.jumpPoint);
        hazard.vars.isScored = true;

        return;
    }

    if(!myPlayer.isInvincible && !myPlayer.isCrashed) {
        crash(scene);
    }
}

function countUp(scoreMc, name, target, pad) {
    const field = getClip(scoreMc, `${name}1`);
    let value = Number(field.text);
    if(value >= target) {
        return;
    }

    value++;
    field.text = value;
    getClip(scoreMc, `${name}2`).text = pad.substr(field.text.length) + value;
}

function updateScore(scene) {
    const hydro = scene.gameState.hydro;
    countUp(getClip(hydro.mainMC, "score_mc"), "score", hydro.myGame.currentScore, "000000");
}

function updateLevel(scene) {
    const hydro = scene.gameState.hydro;
    countUp(getClip(hydro.mainMC, "score_mc"), "level", hydro.myGame.currentLevel, "00");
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
    getClip(hydro.game, "player.art.penguin").gotoAndPlay("Crash");

    const crashMc = getClip(hydro.game, "crash_mc");
    crashMc.x = myPlayer.x;
    crashMc.y = myPlayer.y;
    getClip(crashMc, "art").gotoAndPlay(2);
    hydro.myGame.currentLives--;
    updateLives(scene);
}

export function crashDone(scene) {
    const hydro = scene.gameState.hydro;
    if(hydro.myGame.currentLives > 0) {
        getClip(hydro.game, "player.art.penguin").gotoAndStop("Invincible");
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
    const livesLost = FULL_LIVES - hydro.myGame.currentLives;
    getClip(hydro.mainMC, "lives_mc").gotoAndStop(Math.min(livesLost + 1, FULL_LIVES));
}

function newHazard(scene) {
    const hydro = scene.gameState.hydro;
    const myGame = hydro.myGame;
    if(myGame.hazardCounter >= hydro.myLevel.hazardsInLevel) {
        return;
    }

    const number = myGame.hazardCounter;
    const hazard = getClip(hydro.game, "hazard").duplicate(`h${number}`, number);
    const lane = Math.floor(Math.random() * 8) + 1;
    hazard.x = lane * 40 + 20;
    hazard.vars.id = number;
    hazard.vars.isScored = false;
    hazard.vars.isPlay = false;
    if(hazard.x > 160 && hazard.x < 240) {
        getClip(hydro.game, "boat").gotoAndPlay("Bump");
    }

    const type = Math.floor(Math.random() * hydro.myLevel.hazardKinds);
    hazard.vars.isExtraLife = number === 10 && hydro.myLevel.extraLife && myGame.currentLives < FULL_LIVES;
    hazard.vars.isBuoy = !hazard.vars.isExtraLife && (type === 10 || type === 11);
    hazard.gotoAndStop(hazard.vars.isExtraLife ? 27 : type + 2);
    hydro.myHazards.push(hazard);
    myGame.hazardCounter++;
}

export function removeHazard(scene, hazard) {
    const hydro = scene.gameState.hydro;
    hydro.myHazards = hydro.myHazards.filter((item) => item !== hazard);

    const allSpawned = hydro.myGame.hazardCounter === hydro.myLevel.hazardsInLevel;
    if(allSpawned && hydro.myHazards.length === 0) {
        nextLevel(scene);
    }

    if(!allSpawned) {
        newHazard(scene);
    }

    hazard.remove();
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

function updateDepth(node, y, number) {
    node.setDepth(number + 2000 * y + 1000);
}

export function isPlaying(scene) {
    return scene.gameState.hydro?.listening === true;
}

export function pressSpace(scene) {
    const wasPlaying = isPlaying(scene);
    const button = SPACE_BUTTONS.map((key) => findButton(scene.gameState.root, key)).find(Boolean);
    if(button != null) {
        runButton(scene, button);
    }

    if(wasPlaying && !scene.gameState.closed) {
        jump(scene);
    }
}

function wrapParagraph(paragraph, width) {
    const lines = [];
    let line = "";
    for(const word of paragraph.split(" ")) {
        const longerLine = line === "" ? word : `${line} ${word}`;
        if(line === "" || measureContext.measureText(longerLine).width <= width) {
            line = longerLine;
            continue;
        }

        lines.push(line);
        line = word;
    }

    return [...lines, line];
}

export function wrapText(text, { font, size }, width) {
    measureContext.font = `${size}px ${font}`;

    return text.split("\n").flatMap((paragraph) => wrapParagraph(paragraph, width));
}
