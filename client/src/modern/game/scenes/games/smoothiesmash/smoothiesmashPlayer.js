import { setXScale } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { GROUND_Y } from "./smoothiesmashData.js";
import { addItem, getArt, isFinished, playEffect, setMain, setSub, syncItem } from "./smoothiesmashHelper.js";
import { hurtPlayer } from "./smoothiesmashRules.js";

const MIN_X = -76;
const MAX_X = 836;
const CRASH_Y = 1000;
const RESPAWN_Y = 4000;
const PUSH = 3.2;
const SCALE_STEP = 0.05;

const UP_POSES = {
    airNORMAL: "airNtoU",
    airNtoU: "airUP",
    airUtoN: "airNtoU",
    airDOWN: "airDtoN",
    airDtoN: "airNtoU",
    airNtoD: "airDtoN",
    hurt: "airNtoU"
};

const DOWN_POSES = {
    airNORMAL: "airNtoD",
    airNtoD: "airDOWN",
    airDtoN: "airNtoD",
    airUP: "airUtoN",
    airUtoN: "airNtoD",
    airNtoU: "airUtoN",
    hurt: "airNtoD"
};

const REST_POSES = {
    airUP: "airUtoN",
    airUtoN: "airNORMAL",
    airNtoU: "airUtoN",
    airDOWN: "airDtoN",
    airDtoN: "airNORMAL",
    airNtoD: "airDtoN",
    hurt: "airNORMAL"
};

// up speed, up speed while holding the up key
const BOUNCES = { fruit: [-20, -26], anvil: [-20, -26], bomb: [-30, -56] };

export function addPlayer(game, onLand) {
    const player = addItem(game, game.gameplayHolder, "PlayerMC", {
        x: 500,
        y: 300,
        motionX: 30,
        motionY: -26,
        motionZ: 0,
        crashed: false,
        onLand: onLand,
        update: updatePlayer
    });
    startAir(player, "airNORMAL");

    return player;
}

function changeMain(player, main) {
    player.main = main;
    player.mainChanged = true;
}

function changeSub(player, sub) {
    player.sub = sub;
    player.subChanged = true;
}

function startAir(player, sub) {
    changeMain(player, "air");
    changeSub(player, sub);
}

// reactions

export function bouncePlayer(game) {
    const { player, bounceType } = game;
    player.scaleX = 0.7;
    player.scaleY = 1.4;
    player.motionY = BOUNCES[bounceType][game.keys.up ? 1 : 0];
    syncItem(player);
    if(bounceType !== "fruit") {
        startAir(player, "hurt");
        return;
    }

    if(player.main === "air" && player.sub === "airNORMAL") {
        changeMain(player, "jump");
    }
}

export function knockPlayer(game) {
    const { player } = game;
    changeMain(player, "fall");
    player.scaleX = 1.2;
    player.scaleY = 0.8;
    player.motionY = -30;
    player.motionZ = 0.1;
    playEffect(game, "channel4", "fall1");
}

function respawn(player) {
    Object.assign(player, { x: 500, y: 100, scaleX: 1, scaleY: 1, motionX: 0, motionY: -10, motionZ: 0, crashed: false });
    startAir(player, "airNORMAL");
    setXScale(getArt(player.clip, 1), 100);
}

// keys

function lean(player, poses, sub) {
    if(player.main === "jump") {
        startAir(player, sub);
        return;
    }

    if(player.main === "air" && poses.includes(player.sub)) {
        changeSub(player, sub);
    }
}

function steer(game, player) {
    const { keys } = game;
    if(keys.up) {
        player.motionY -= player.main === "fall" ? 0 : 0.1;
        player.motionY -= player.motionY < 0 ? 0.4 : 0;
        lean(player, ["airNORMAL", "airUtoN"], "airNtoU");
    }

    if(keys.down && !keys.up) {
        dive(player);
        lean(player, ["airNORMAL", "airDtoN"], "airNtoD");
    }

    if(keys.left) {
        turn(player, -1);
    }

    if(keys.right) {
        turn(player, 1);
    }
}

function dive(player) {
    if(player.main === "fall") {
        return;
    }

    player.motionY += 1;
    if(player.motionY > 0) {
        player.motionY += 1;
    }
}

function turn(player, side) {
    setXScale(getArt(player.clip, 1), side * 100);
    player.motionX += side * PUSH;
}

// movement

function movePlayer(player) {
    const isFalling = player.main === "fall";
    player.motionX *= 0.8;
    player.motionY *= isFalling ? 1 : 0.98;
    player.motionZ *= 0.98;
    player.x += player.motionX;
    player.y += player.motionY;
    if(isFalling) {
        player.scaleX += player.motionZ;
        player.scaleY = player.scaleX;
    }
}

function checkFall(game, player) {
    if(player.y > RESPAWN_Y) {
        respawn(player);
        return;
    }

    if(player.y > CRASH_Y && !player.crashed) {
        player.crashed = true;
        playEffect(game, "channel4", "fall2");
        hurtPlayer(game);
    }
}

function keepInside(player) {
    if(player.x < MIN_X) {
        player.x = MIN_X;
        player.motionX = Math.abs(player.motionX);
    }

    if(player.x > MAX_X) {
        player.x = MAX_X;
        player.motionX = -Math.abs(player.motionX);
    }
}

function settle(scale) {
    let ret = scale;
    if(ret < 1) {
        ret += SCALE_STEP;
    }

    if(ret > 1) {
        ret -= SCALE_STEP;
    }

    return ret;
}

// poses

function getNextPose(game, sub) {
    const { keys } = game;
    if(keys.up) {
        return UP_POSES[sub] ?? sub;
    }

    return (keys.down ? DOWN_POSES : REST_POSES)[sub] ?? sub;
}

function showPose(game, player) {
    if(player.main === "jump" && !player.mainChanged && isFinished(getArt(player.clip, 2))) {
        startAir(player, "airNORMAL");
    }

    if(player.mainChanged) {
        setMain(player, player.main);
        player.mainChanged = false;
        player.subChanged = true;
    }

    if(player.main !== "air") {
        return;
    }

    if(isFinished(getArt(player.clip, 3))) {
        changeSub(player, getNextPose(game, player.sub));
    }

    if(player.subChanged) {
        setSub(player, player.sub);
        player.subChanged = false;
    }
}

function updatePlayer(game, player) {
    player.motionY += player.main === "fall" ? 4 : 1;
    steer(game, player);
    movePlayer(player);
    if(player.y > GROUND_Y && player.main === "air") {
        player.y = GROUND_Y;
        player.onLand(game);
    }

    checkFall(game, player);
    keepInside(player);
    player.scaleX = settle(player.scaleX);
    player.scaleY = settle(player.scaleY);
    showPose(game, player);
    syncItem(player);
}
