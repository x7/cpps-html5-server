import { SKY_CONDITIONS } from "./pufflerescueLevel.js";
import { holder, playerClip, rootClip, sendStamp } from "./pufflerescueState.js";

export function addSkyAchievements(scene) {
    const game = scene.gameState;
    if(game.theme !== "volcanoe" || game.stageN < 7) {
        return;
    }

    const check = SKY_CONDITIONS[game.levelN];
    if(check == null || !check(game)) {
        return;
    }

    game.zoomParts = true;
    const parts = holder(scene)?.child("environment.parts");
    const balloons = holder(scene)?.child("aboveHolder.balloonHolder");
    let depth = 2000;
    for(const item of scene.ui.skyBalloons[game.levelN]) {
        const balloon = parts?.attach(item.export, `${item.export}${depth}`, depth);
        balloon.setPosition(item.x, item.y);
        balloon.setScale(1);
        const twin = balloons?.attach(`${item.export}twin`, `twin${depth}`, depth);
        twin.setPosition(balloon?.x, balloon?.y);
        twin.setScale(1);
        if(balloon != null) {
            balloon.vars.twin = twin;
            Object.assign(balloon.vars, item.vars);
        }

        if(item.facing != null) {
            balloon.vars.facingD = item.facing;
            balloon?.child("art.art")?.gotoAndStop(item.facing);
        }

        depth++;
    }
}

export function dieReset(scene) {
    const game = scene.gameState;
    const hud = rootClip(scene).child("hud");
    if(game.lives <= 0) {
        hud.attach("popup_gameover", "popup", 10).setPosition(380, 240);
        return;
    }

    game.lives--;
    if(game.lives === 0) {
        game.almostLost = true;
    }

    hud.child("hud_display.lives").gotoAndStop(game.lives + 1);
    const player = playerClip(scene);
    player.gotoAndStop(game.playerStyle);
    player.child("art").gotoAndStop("still");
    game.playerDirection = "up";
    player.setPosition(game.checkPointX * game.tileSize, game.checkPointY * game.tileSize);
    player.alpha = 1;
    game.playerReady = true;
    game.playerRiding = false;
    game.playerTargetOffsetX = 0;
    game.playerTargetOffsety = 0;
    game.platformPause = false;
    showGlow(scene);
    if(game.playerStyle === "jet") {
        game.hasFlew = false;
        game.playerMotionZ = 0;
        game.playerPosZ = 100;
        player.child("art").setScale(game.playerPosZ / 100);
    }
}

export function showGlow(scene) {
    const game = scene.gameState;
    const player = playerClip(scene);
    const glow = holder(scene).child("particles").attach("glow", "glow", 1);
    glow.setPosition(player.x + game.tileSize / 2, player.y + game.tileSize / 2);
}

export function showPoints(scene, x, y) {
    const player = playerClip(scene);
    const poof = holder(scene).child("particles").attach("popup_pts", "poof", 2);
    poof.setPosition(x ?? player.x + 25, y ?? player.y + 25);
}

export function achievementUnlocked(scene, name, posX, posY) {
    const game = scene.gameState;
    const info = scene.ui.achievements[name];
    if(game.achievementMode !== true || info == null) {
        return;
    }

    if(info.theme != null && game.theme !== info.theme) {
        return;
    }

    if(game[info.flag] !== false) {
        return;
    }

    if(info.badge) {
        const badge = holder(scene)?.child("aboveHolder")?.attach("secretbadge", "secretbadge", 100);
        badge.setPosition(posX, posY);
    }

    if(info.points > 0) {
        game.scoreN += info.points;
        game.pts = `+ ${info.points}`;
        showPoints(scene);
    }

    game[info.flag] = true;
    game.achievementdescrip = info.text;
    if(info.stamp != null) {
        sendStamp(scene, info.stamp);
    }

    if(name === "lightupballoons") {
        for(let i = 1; i <= 3; i++) {
            holder(scene)?.child(`aboveHolder.balloonHolder.secretlightupballoon${i}`)?.gotoAndStop("shrinkaway");
        }
    }
}
