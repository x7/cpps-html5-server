import { uiData, trackData } from "./cartsurferData.js";
import { drawClip, playSound } from "./cartsurferHelper.js";

const FINISH_ROOM = "MineShackScene";
const MOVES_ENDING_STANCE = ["grind", "spin", "lean"];

export function resetGameState(scene) {
    const mines = uiData.mines;

    scene.gameState = {
        myLives: uiData.rules.lives,
        myScore: 0,
        myLastSafeSeg: 0,
        currentSeg: 0,
        mineArray: mines[Math.floor(Math.random() * mines.length)],
        myGame: null,
        listening: false,
        enterFrame: false,
        gameOverCalled: false,
        shownScore: 0,
        livesFrame: 1,
        gameFrame: 1,
        trackFrame: 1,
        trackStopped: false,
        cartState: 1,
        cartFrame: 1,
        cartStopped: false,
        pointFrame: 1,
        pointPlaying: false,
        messageFrame: 1,
        messagePlaying: false,
        keysHeld: new Set()
    };
}

function createMyGame() {
    return {
        isCorner: false,
        isGameOver: false,
        points: 0,
        bonusPoints: 0,
        stance: "none",
        isTrick: false,
        trick: undefined,
        lastTrick: undefined,
        isMove: false,
        move: undefined,
        moveCounter: 0,
        isCrashed: false,
        keyDown: undefined
    };
}

export function startPlaying(scene) {
    startGame2(scene);
    scene.startScreen.setVisible(false);
}

function startGame2(scene) {
    const state = scene.gameState;
    scene.livesHolder.setVisible(true);
    scene.scoreHolder.setVisible(true);
    state.myGame = createMyGame();
    state.currentSeg = state.myLastSafeSeg;
    state.listening = true;
    state.enterFrame = true;
    noStance(scene);
    setGameFrame(scene, state.mineArray[state.currentSeg]);
    setCartState(scene, uiData.rules.cartFrames.enter);
}

function setGameFrame(scene, frame) {
    const state = scene.gameState;
    if(frame === state.gameFrame) {
        return;
    }

    state.gameFrame = frame;
    state.trackFrame = 1;
}

function setCartState(scene, cartState) {
    const state = scene.gameState;
    if(cartState === state.cartState) {
        return;
    }

    state.cartState = cartState;
    state.cartFrame = 1;
    state.cartStopped = false;
}

function getTrackClip(scene) {
    const items = trackData.game[scene.gameState.gameFrame - 1];
    for(const item of items) {
        if(item.clip != null) {
            return item.clip;
        }
    }

    return null;
}

function playPoint(scene) {
    scene.gameState.pointFrame = 2;
    scene.gameState.pointPlaying = true;
}

// keys

export function handleKeyDown(scene, event) {
    const state = scene.gameState;
    state.keysHeld.add(event.keyCode);
    if(event.keyCode === 32 && isRestartReady(scene)) {
        state.messageFrame = uiData.messages.restartDoneFrame;
        state.messagePlaying = true;
        startGame2(scene);

        return;
    }

    if(!state.listening) {
        return;
    }

    onKeyDown(scene);
}

export function handleKeyUp(scene, event) {
    const state = scene.gameState;
    state.keysHeld.delete(event.keyCode);
    if(!state.listening || state.myGame.isCrashed) {
        return;
    }

    const myGame = state.myGame;
    const move = myGame.move;
    stopMove(scene);
    if(MOVES_ENDING_STANCE.includes(move)) {
        noStance(scene);
    }

    myGame.keyDown = undefined;
}

function isRestartReady(scene) {
    const frame = scene.gameState.messageFrame;

    return frame >= uiData.messages.readyFrame && frame < uiData.messages.restartDoneFrame;
}

function getHeldKey(scene) {
    for(const entry of uiData.keyOrder) {
        if(scene.gameState.keysHeld.has(entry.code)) {
            return entry.key;
        }
    }

    return null;
}

function onKeyDown(scene) {
    const myGame = scene.gameState.myGame;
    if(myGame.isTrick || myGame.isCrashed) {
        return;
    }

    const heldKey = getHeldKey(scene);
    if(heldKey != null) {
        myGame.keyDown = heldKey;
    }

    const actions = uiData.keyActions[myGame.stance];
    const action = actions[myGame.keyDown];
    if(action == null) {
        return;
    }

    KEY_HANDLERS[action.type](scene, myGame, action);
}

const KEY_HANDLERS = {
    move(scene, myGame, action) {
        myGame.isMove = true;
        myGame.move = action.name;
        setCartState(scene, action.cart);
    },
    trick(scene, myGame, action) {
        myGame.isTrick = true;
        myGame.trick = action.name;
        setCartState(scene, action.cart);
    },
    stance(scene, myGame, action) {
        myGame.stance = action.name;
        setCartState(scene, action.cart);
    },
    noStance(scene) {
        noStance(scene);
    }
};

// rules

function onEnterFrame(scene) {
    const myGame = scene.gameState.myGame;
    if(!myGame.isCrashed) {
        checkMoveCounter(scene, myGame);
        checkCorner(scene, myGame);
    }

    updateScore(scene);
}

function checkMoveCounter(scene, myGame) {
    const rules = uiData.rules;
    if(!myGame.isMove || myGame.isCorner) {
        return;
    }

    myGame.moveCounter++;
    if(myGame.moveCounter > rules.maxMoveCounter) {
        crashMove(scene, getSideCrash(myGame));
        return;
    }

    if(myGame.moveCounter > rules.maxSlideMoveCounter) {
        if(myGame.move === "slide") {
            crashMove(scene, getSideCrash(myGame));
        }

        return;
    }

    if(myGame.moveCounter > rules.maxGrindMoveCounter && myGame.move === "grind") {
        crashMove(scene, rules.cartFrames.midCrash);
    }
}

function getSideCrash(myGame) {
    if(myGame.keyDown === "left") {
        return uiData.rules.cartFrames.leftCrash;
    }

    return uiData.rules.cartFrames.rightCrash;
}

function crashMove(scene, cartState) {
    scene.gameState.myGame.isCrashed = true;
    reduceLives(scene);
    stopGame(scene);
    setCartState(scene, cartState);
}

function checkCorner(scene, myGame) {
    if(!myGame.isCorner) {
        return;
    }

    if(myGame.isTrick || myGame.keyDown !== getCornerKey(scene)) {
        crash(scene);
    }
}

function getCornerKey(scene) {
    const state = scene.gameState;
    if(state.mineArray[state.currentSeg] === 2) {
        return "right";
    }

    return "left";
}

// TODO: stamps (tricks in a row, wobbling, puffle) are not tracked
function stopTrick(scene) {
    const myGame = scene.gameState.myGame;
    if(myGame == null || !myGame.isTrick || myGame.isCrashed) {
        return;
    }

    const rules = uiData.rules;
    playPoint(scene);
    myGame.isTrick = false;
    myGame.stance = rules.trickDone[myGame.trick];
    setCartState(scene, rules.frames[myGame.stance]);

    const earned = getTrickScore(myGame);
    myGame.points = earned;
    scene.gameState.myScore += earned;
    myGame.lastTrick = myGame.trick;
    myGame.trick = undefined;
}

function getTrickScore(myGame) {
    const fullScore = uiData.rules.scores[myGame.trick];
    if(myGame.lastTrick === myGame.trick) {
        return Math.floor(fullScore / 2);
    }

    return fullScore;
}

function stopMove(scene) {
    const myGame = scene.gameState.myGame;
    if(!myGame.isMove || myGame.isCrashed) {
        return;
    }

    awardMove(scene, myGame);
    myGame.isMove = false;
    myGame.moveCounter = 0;
    setCartState(scene, uiData.rules.frames[myGame.stance]);
    myGame.move = undefined;
}

function awardMove(scene, myGame) {
    const rules = uiData.rules;
    const maxCounters = { grind: rules.maxGrindMoveCounter, slide: rules.maxSlideMoveCounter };
    const maxCounter = maxCounters[myGame.move];
    if(maxCounter == null) {
        return;
    }

    if(myGame.moveCounter <= rules.minMoveCounter && myGame.bonusPoints <= 0) {
        return;
    }

    playPoint(scene);
    const earned = Math.round(myGame.moveCounter / maxCounter * rules.scores[myGame.move]);
    myGame.points = earned + myGame.bonusPoints;
    scene.gameState.myScore += earned + myGame.bonusPoints;
    myGame.bonusPoints = 0;
}

function noStance(scene) {
    const myGame = scene.gameState.myGame;
    myGame.isTrick = false;
    myGame.trick = undefined;
    myGame.isMove = false;
    myGame.move = undefined;
    myGame.moveCounter = 0;
    myGame.stance = "none";
    setCartState(scene, 1);
}

function nextSeg(scene) {
    const state = scene.gameState;
    const myGame = state.myGame;
    if(state.mineArray[state.currentSeg] === 1) {
        state.myLastSafeSeg = state.currentSeg;
    }

    state.currentSeg = getNextSeg(state, myGame);
    setGameFrame(scene, state.mineArray[state.currentSeg]);
}

function getNextSeg(state, myGame) {
    if(myGame == null || myGame.isCrashed || myGame.isGameOver) {
        return state.myLastSafeSeg;
    }

    return state.currentSeg + 1;
}

function startCorner(scene) {
    const myGame = scene.gameState.myGame;
    if(myGame == null) {
        return;
    }

    myGame.isCorner = true;
}

function stopCorner(scene) {
    const myGame = scene.gameState.myGame;
    if(myGame == null) {
        return;
    }

    myGame.isCorner = false;
    if(myGame.isCrashed) {
        return;
    }

    if(myGame.move === "grind" || myGame.move === "slide") {
        myGame.bonusPoints = uiData.rules.cornerBonus;
        return;
    }

    playPoint(scene);
    myGame.points = uiData.rules.scores.lean;
    scene.gameState.myScore += uiData.rules.scores.lean;
}

function crash(scene) {
    scene.gameState.myGame.isCrashed = true;
    setCartState(scene, uiData.rules.cartFrames.midCrash);
    reduceLives(scene);
    stopGame(scene);
}

function reduceLives(scene) {
    const state = scene.gameState;
    state.myLives -= 1;
    state.livesFrame = Math.min(4, 5 - state.myLives);
}

function stopGame(scene) {
    const state = scene.gameState;
    if(state.myGame.isGameOver) {
        return;
    }

    if(state.myLives > 0) {
        state.listening = false;
        state.enterFrame = false;
        state.messageFrame = uiData.messages.restartFrame;
        state.messagePlaying = true;

        return;
    }

    state.myGame.isGameOver = true;
    gameOver(scene);
}

function updateScore(scene) {
    const state = scene.gameState;
    state.shownScore += getScoreStep(state.myScore - state.shownScore);

    const shown = String(state.shownScore);
    scene.scoreFront.setText(shown);
    scene.scoreBack.setText("000000".substr(shown.length) + shown);
}

function getScoreStep(difference) {
    if(difference > 20) {
        return 20;
    }

    if(difference > 10) {
        return 10;
    }

    if(difference > 0) {
        return 1;
    }

    return 0;
}

export function gameOver(scene, exitRoom = null) {
    const state = scene.gameState;
    if(state.gameOverCalled) {
        return;
    }

    state.gameOverCalled = true;
    if(state.myGame != null) {
        state.myGame.isGameOver = true;
    }

    state.listening = false;
    state.enterFrame = false;
    scene.sendGameOver(Math.floor(state.myScore / 10), exitRoom);
}

function finishTrack(scene) {
    gameOver(scene, FINISH_ROOM);
    scene.cartView.container.setVisible(false);
    scene.livesHolder.setVisible(false);
    scene.scoreHolder.setVisible(false);
    scene.pointHolder.setVisible(false);
    scene.gameState.trackStopped = true;
}

// frame events

const TRACK_CALLS = {
    nextSeg: nextSeg,
    startCorner: startCorner,
    stopCorner: stopCorner,
    finish: finishTrack
};

const CART_CALLS = {
    stopTrick: stopTrick,
    noStance: noStance,
    cornerLoop: cornerLoop
};

function cornerLoop(scene) {
    const state = scene.gameState;
    if(state.myGame == null || !state.myGame.isCorner) {
        return;
    }

    state.cartFrame = 4;
}

function advanceTrack(scene) {
    const state = scene.gameState;
    if(state.trackStopped) {
        return;
    }

    const clip = getTrackClip(scene);
    state.trackFrame = state.trackFrame % trackData.clips[clip].length + 1;

    const event = trackData.trackEvents[clip]?.[state.trackFrame];
    if(event != null) {
        TRACK_CALLS[event.call](scene);
    }
}

function advanceCart(scene) {
    const state = scene.gameState;
    if(state.cartStopped) {
        return;
    }

    const cartState = trackData.cartStates[state.cartState - 1];
    state.cartFrame = state.cartFrame % trackData.clips[cartState.clip].length + 1;

    const frame = (state.cartFrame - 1) % cartState.frames + 1;
    const event = trackData.cartEvents[cartState.clip]?.[frame];
    if(event == null) {
        return;
    }

    if(event.sound != null) {
        playSound(scene, event.sound, 1);
    }

    if(event.stop) {
        state.cartStopped = true;
    }

    if(event.call != null) {
        CART_CALLS[event.call](scene);
    }
}

function advancePoint(scene) {
    const state = scene.gameState;
    if(!state.pointPlaying) {
        return;
    }

    state.pointFrame++;
    if(state.pointFrame > uiData.point.frames.length) {
        state.pointFrame = 1;
        state.pointPlaying = false;
    }

    if(state.pointFrame === 3 && state.myGame.points > 0) {
        scene.pointText.setText(String(state.myGame.points));
    }
}

function advanceMessages(scene) {
    const state = scene.gameState;
    if(!state.messagePlaying) {
        return;
    }

    state.messageFrame++;
    if(state.messageFrame === uiData.messages.waitFrame) {
        state.messagePlaying = false;
    }

    if(state.messageFrame >= uiData.messages.endFrame) {
        state.messageFrame = 1;
        state.messagePlaying = false;
    }
}

export function tick(scene) {
    advanceTrack(scene);
    advanceCart(scene);
    if(scene.gameState.enterFrame) {
        onEnterFrame(scene);
    }

    advancePoint(scene);
    advanceMessages(scene);
    render(scene);
}

export function render(scene) {
    const state = scene.gameState;
    const trackItems = [];
    for(const item of trackData.game[state.gameFrame - 1]) {
        trackItems.push(getTrackItem(item, state.trackFrame));
    }

    drawClip(scene.trackView, trackItems, scene.bodyColor);

    const cartState = trackData.cartStates[state.cartState - 1];
    drawClip(scene.cartView, [{ m: cartState.m, clip: cartState.clip, frame: state.cartFrame }], scene.bodyColor);

    renderHud(scene);
}

function getTrackItem(item, trackFrame) {
    if(item.clip == null) {
        return item;
    }

    return { m: item.m, clip: item.clip, frame: trackFrame };
}

function renderHud(scene) {
    const state = scene.gameState;
    const icons = scene.lifeIcons;
    for(let i = 0; i < icons.length; i++) {
        icons[i].setVisible(i < 4 - state.livesFrame);
    }

    const pointFrame = uiData.point.frames[state.pointFrame - 1];
    scene.pointBox.setVisible(pointFrame != null);
    if(pointFrame != null) {
        scene.pointBox.setPosition(uiData.point.x + pointFrame.x, uiData.point.y + pointFrame.y);
        scene.pointBox.setScale(pointFrame.scale);
    }

    const messageFrame = uiData.messages.frames[state.messageFrame - 1];
    scene.restartBox.setVisible(messageFrame != null);
    if(messageFrame != null) {
        scene.restartBox.setScale(messageFrame.scale);
    }
}
