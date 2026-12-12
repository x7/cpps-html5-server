import { mc } from "./wavesHelper.js";
import { attachMovie, swapDepths } from "./wavesClip.js";

const STABILIZE_STEPS = [[120, 120, 40], [60, 60, 20], [30, 30, 10], [10, 10, 4]];
const SURFACES = [["watersurface", 1], ["watersurface2", 1.5], ["watersurface3", 2], ["watersurface4", 3]];
const RISE_STEPS = [["watersurface", 0.5], ["watersurface2", 1], ["watersurface3", 1.5], ["watersurface4", 2]];
const FOLLOWERS = ["puffle", "playerswake.ripples", "watersurface", "watersurface2", "watersurface3", "watersurface4", "map.water", "hazard", "hazard2", "playerswake.popup", "playerswake.popuppuffle"];

export function mouseAngle(game) {
    const player = mc(game.root, "player");
    game.horizontalside = game.mouseX - player.x;
    game.verticalside = -1 * (game.mouseY - player.y);
    game.angle = Math.atan2(game.verticalside, game.horizontalside);
    game.angle = Math.round(game.angle / Math.PI * 180);
    game.angle = -1 * game.angle;
}

function leanTowardAngle(player, angle) {
    if(player.rotation > Math.round(angle)) {
        player.rotation -= (player.rotation - Math.round(angle)) / 6;
    }

    if(player.rotation < Math.round(angle)) {
        player.rotation += (Math.round(angle) - player.rotation) / 6;
    }
}

function lowestCount(game) {
    if(game.doingAdvancedTrick == true) {
        return 0;
    }

    if(game.doingtrick == true) {
        return 1;
    }

    return 2;
}

function easeDefault(current, lowest) {
    if(current > lowest) {
        return current - 1;
    }

    if(current < lowest) {
        return current + 1;
    }

    return current;
}

export function addFlipPoints(game) {
    let count = game.flipsmade;
    while(count > 0) {
        game.flippoints += count * (game.doingtrick == true ? 20 : 10);
        count -= 1;
    }
}

function grindTick(game) {
    if(game.grindpointcount > 0) {
        game.grindpointcount -= 1;
        return;
    }

    game.grindpoints += 1;
    if(game.doingtrick == true) {
        game.totaltrickgrindpoints += 1;
    }

    if(game.doingAdvancedTrick == true) {
        game.grindpoints += 1;
    }

    game.lowestgpc = lowestCount(game);
    game.defaultgrindpointcount = easeDefault(game.defaultgrindpointcount, game.lowestgpc);
    game.grindpointcount = game.defaultgrindpointcount;
}

export function showPopup(game, xOffset, yOffset) {
    const wake = mc(game.root, "playerswake");
    const player = mc(game.root, "player");
    if(wake.removed) {
        return null;
    }

    const popup = attachMovie(wake, "popuppoints", "popup", 200);
    mc(popup, "points_mc.points_tf").text = String(game.pointsPopupCount);
    popup.x = player.x - wake.x + xOffset;
    popup.y = player.y - wake.y + yOffset;

    return popup;
}

export function flipLabel(flipsmade) {
    if(flipsmade == 1) {
        return flipsmade + " FLIP";
    }

    if(flipsmade > 0) {
        return flipsmade + " FLIPS";
    }

    return " ";
}

export function grindingfunction(game) {
    const player = mc(game.root, "player");
    game.playerY = 0;
    game.playerYmomentum = 0;
    game.grinding = true;
    game.flipspeed = 0;
    game.backfliptest = 1;
    game.frontfliptest = 1;
    mouseAngle(game);
    leanTowardAngle(player, game.angle);
    if(player.rotation >= 80 || player.rotation <= -80) {
        game.balance -= 100;
        game.wipeout = true;
        player.rotation = 0;
        game.grinding = false;
    }

    if(game.flipdegree < 0) {
        game.flipdegree *= -1;
    }

    game.flipsmade = Math.round(game.flipdegree / 360);
    grindTick(game);
    addFlipPoints(game);
    if(game.grindpoints <= 0) {
        return;
    }

    game.pointsPopupCount = game.flippoints + game.grindpoints + game.holdpoints;
    const popup = showPopup(game, 0, -100);
    game.flippoints = 0;
    mc(popup, "flips_mc.flips_tf").text = flipLabel(game.flipsmade);
}

export function endgrindingfunction(game) {
    mc(game.root, "playerswake.popup").gotoAndStop(1);
    game.playerY = -10;
    game.grinding = false;
    game.didgrind = true;
    if(game.mostgrindpoints < game.grindpoints) {
        game.mostgrindpoints = game.grindpoints;
    }

    if(game.gameplay == false) {
        game.pointsPopupCount = 0;
    }

    game.grindpointcount = 1;
    game.defaultgrindpointcount = 1;
}

function holdCountFor(game) {
    const flipped = game.flipsmade > 0;
    if(game.doingAdvancedTrick == true) {
        return flipped ? 0 : 1;
    }

    return flipped ? 1 : 2;
}

export function intheairfunction(game) {
    game.onwater = false;
    game.grinding = false;
    if(game.doingtrick == true) {
        holdTick(game);
    }

    addFlipPoints(game);
    if(!(game.flippoints + game.holdpoints + game.grindpoints > 0)) {
        return;
    }

    game.pointsPopupCount = game.flippoints + game.grindpoints + game.holdpoints;
    if(game.wipeout == true) {
        game.pointsPopupCount = 0;
    }

    const popup = showPopup(game, 0, -100);
    game.flippoints = 0;
    mc(popup, "flips_mc.flips_tf").text = "";
}

function holdTick(game) {
    if(game.holdpointcount > 0) {
        game.holdpointcount -= 1;
        return;
    }

    game.holdpoints += 1;
    game.holdpointcount = holdCountFor(game);
}

export function steerpufflefunction(game) {
    const puffle = mc(game.root, "puffle");
    const player = mc(game.root, "player");
    steerPuffleY(game, puffle, player);
    steerPuffleX(game, puffle, player);
    game.puffleJumped = false;
}

function steerPuffleY(game, puffle, player) {
    if(puffle.y < player.y + 50) {
        if(game.puffleY < 4) {
            game.puffleY += (player.y - puffle.y) / 100;
            return;
        }

        if(game.puffleY > 4) {
            game.puffleY = 4;
        }

        return;
    }

    if(!(puffle.y > player.y + 50)) {
        return;
    }

    if(game.puffleY > -40) {
        game.puffleY -= (puffle.y - player.y) / 100;
        return;
    }

    if(game.puffleY < -40) {
        game.puffleY = -40;
    }
}

function steerPuffleX(game, puffle, player) {
    if(puffle.x > player.x - 100) {
        if(game.puffleX > -20) {
            game.puffleX -= (puffle.x + 100 - player.x) / 100;
        }

        return;
    }

    if(!(puffle.x < player.x - 100)) {
        return;
    }

    const limit = puffle.x < 170 ? 30 : 20;
    if(game.puffleX < limit) {
        game.puffleX += (player.x - (puffle.x + 100)) / 100;
        return;
    }

    if(puffle.x < 170 && game.puffleX > 30) {
        game.puffleX = 30;
    }
}

export function swappuffle(game) {
    const puffle = mc(game.root, "puffle");
    const swap = mc(game.root, "puffleswap");
    if(puffle.removed || swap.removed) {
        return;
    }

    swapDepths(puffle, swap);
}

export function mousecontrolling(game) {
    const player = mc(game.root, "player");
    const mouseX = game.mouseX;
    const mouseY = game.mouseY;
    if(player.y > mouseY && player.x > mouseX && game.grinding == false) {
        game.playerXmomentum = (mouseY - player.y + (mouseX - player.x)) / 200 + game.boardupgrade * 2;
    }

    if(player.y < mouseY && game.grinding == false) {
        game.playerYmomentum = (mouseY - player.y) / 100 + game.boardupgrade;
        game.playerXmomentum = (mouseY - player.y + (mouseX - player.x)) / 200 + game.boardupgrade * 2;
    }

    if(player.y > mouseY && game.grinding == false) {
        game.playerYmomentum = -(player.y - mouseY) / 100 - game.boardupgrade * 2;
    }

    if(player.x < mouseX) {
        game.lean = "forward";
    }

    if(player.x > mouseX) {
        game.lean = "back";
    }
}

function frictionOf(value, high, step) {
    if(value > high) {
        return value * 0.9;
    }

    if(value > 0) {
        return value - step;
    }

    if(value < 0) {
        return value + step;
    }

    return value;
}

function frictionX(value) {
    if(value < -40) {
        return value * 0.9;
    }

    return frictionOf(value, 40, 0.5);
}

export function calculatefriction(game) {
    game.puffleY = frictionOf(game.puffleY, 20, 0.5);
    game.playerY = frictionOf(game.playerY, 30, 0.5);
    game.playerX = frictionX(game.playerX);
    if(game.playerY < -52) {
        game.playerY = -52;
    }

    if(game.playerX > 52) {
        game.playerX = 52;
    }
}

export function calculateplayerspeed(game) {
    if(game.playerX != 0) {
        game.speedX = Math.abs(game.playerX);
    }

    if(game.playerY != 0) {
        game.speedY = Math.abs(game.playerY);
    }

    game.playerspeed = (game.speedX + game.speedY) / 2;
}

export function playermovingright(game) {
    mc(game.root, "puffle").x -= game.playerX / 2;
    mc(game.root, "playerswake.ripples").x -= game.playerX;
    for(const [name, factor] of SURFACES) {
        mc(game.root, name).x -= game.playerX * factor;
    }
}

export function playermovingvertical(game) {
    for(const path of FOLLOWERS) {
        mc(game.root, path).y -= game.playerY;
    }
}

export function wavesrising(game) {
    if(game.waveoffsetdirection == "up" && game.waveoffset > -10) {
        moveSurfaces(game, -1);
        return;
    }

    if(game.waveoffsetdirection == "up") {
        game.waveoffsetdirection = "down";
        return;
    }

    if(game.waveoffsetdirection == "down" && game.waveoffset < 0) {
        moveSurfaces(game, 1);
        return;
    }

    if(game.waveoffsetdirection == "down") {
        game.waveoffsetdirection = "up";
    }
}

function moveSurfaces(game, direction) {
    game.waveoffset += 0.5 * direction;
    for(const [name, step] of RISE_STEPS) {
        mc(game.root, name).y += step * direction;
    }
}

export function loopwatersurface(game) {
    for(const [name] of SURFACES) {
        const surface = mc(game.root, name);
        if(surface.x < -800) {
            surface.x += 800;
            continue;
        }

        if(surface.x > 0) {
            surface.x -= 800;
        }
    }
}

export function pullingahead(game) {
    const player = mc(game.root, "player");
    const wave = mc(game.root, "wave");
    if(!(game.playerY > 0 && game.onwater == true && game.lastplayerY < player.y)) {
        wave.x -= (game.playerX - 20) / 10;
        return;
    }

    const pull = game.playerY + (game.playerX - 20) / 10;
    wave.x -= pull;
    if(game.sharkattack == true) {
        mc(game.root, "shark").x -= pull;
    }

    if(game.puffleOnwater == true) {
        game.puffleX -= (game.playerY + (game.playerX - 20) / 8) / 20;
    }
}

function clampAxis(node, axis, low, high, lowValue, highValue) {
    if(node[axis] > high) {
        node[axis] = highValue;
        return;
    }

    if(lowValue != null && node[axis] < low) {
        node[axis] = lowValue;
    }
}

export function keepcharactersonscreen(game) {
    const player = mc(game.root, "player");
    const puffle = mc(game.root, "puffle");
    clampAxis(player, "x", 0, 760, 1, 759);
    clampAxis(player, "y", 0, 480, 1, 479);
    clampAxis(puffle, "x", -100, 860, -99, 859);
    clampAxis(puffle, "y", -100, 680, null, 679);
}

function perspectiveOf(game, node) {
    const water = mc(game.root, "map.water");
    const scale = (node.y - water.y + 200 - game.baseoffset) / 4;
    node.xscale = scale;
    node.xscale = Math.min(200, Math.max(100, node.xscale));
    node.yscale = scale;
    node.yscale = Math.min(200, Math.max(100, node.yscale));
}

export function playerperspective(game) {
    perspectiveOf(game, mc(game.root, "player"));
}

export function puffleperspective(game) {
    const puffle = mc(game.root, "puffle");
    if(puffle.removed) {
        return;
    }

    perspectiveOf(game, puffle);
}

function ripplePair(ripples, index) {
    return mc(ripples, "ripple" + index);
}

export function placeripplefunction(game) {
    const ripples = mc(game.root, "playerswake.ripples");
    const player = mc(game.root, "player");
    if(ripples.removed) {
        return;
    }

    const ripple = attachMovie(ripples, "ripple", "ripple" + game.ripplei, game.ripplei);
    ripple.x = -ripples.x + player.x;
    ripple.y = -ripples.y + player.y;
    mc(ripple, "ripple.waketop").gotoAndPlay(game.rippleframe * 2);
    mc(ripple, "ripple.wakebottom").gotoAndPlay(game.rippleframe * 2);
    game.rippleframe = game.rippleframe < 6 ? game.rippleframe + 2 : 1;
    if(ripplePair(ripples, game.ripplei + 1).x == 0 || game.playerspeed < 3) {
        ripple.gotoAndStop("gone");
    }

    ripple.xscale = game.playerspeed * 10;
    const other = ripplePair(ripples, game.ripplei == -1 ? game.ripplei - 40 : game.ripplei + 1);
    game.horizontalside = ripple.x - other.x;
    game.verticalside = -1 * (ripple.y - other.y);
    game.angle = Math.round(Math.atan2(game.verticalside, game.horizontalside) / Math.PI * 180);
    ripple.rotation = -1 * game.angle;
    game.ripplei = game.ripplei < -40 ? -1 : game.ripplei - 1;
}

const BACK_STEPS = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
const FRONT_STEPS = [[1, 1], [-1, 1], [-1, -1], [1, -1]];

function gestureStep(game, state, steps, direction) {
    const stage = game[state.test];
    const [dirX, dirY] = steps[stage - 2];
    const movedX = dirX < 0 ? game.mouseX < game[state.x] - 1 : game.mouseX > game[state.x] + 1;
    const movedY = dirY < 0 ? game.mouseY < game[state.y] - 1 : game.mouseY > game[state.y] + 1;
    if(!(movedX && movedY)) {
        if(stage == 2) {
            game[state.test] = 1;
        }

        return;
    }

    game[state.x] = game.mouseX;
    game[state.y] = game.mouseY;
    if(stage < 5) {
        game[state.test] = stage + 1;
        game.flipspeed += direction * state.step(game);

        return;
    }

    game[state.test] = 2;
    game.flipspeed += direction * 4;
    game[state.other] = 0;
}

function detectGesture(game, state, steps, direction) {
    const stage = game[state.test];
    if(stage == 1 && game.falling == false && game.grinding == false && game.didgrind == false) {
        game[state.x] = game.mouseX;
        game[state.y] = game.mouseY;
        game[state.test] = 2;

        return;
    }

    if(stage >= 2 && stage <= 5) {
        gestureStep(game, state, steps, direction);
    }
}

export function detectbackflipgesture(game) {
    detectGesture(game, { test: "backfliptest", other: "frontfliptest", x: "recordmouseX", y: "recordmouseY", step: () => 2 }, BACK_STEPS, -1);
}

export function detectfrontflipgesture(game) {
    detectGesture(game, { test: "frontfliptest", other: "backfliptest", x: "recordmouseXF", y: "recordmouseYF", step: (values) => 2 + values.boardupgrade * 2 }, FRONT_STEPS, 1);
}

export function slowflipspeed(game) {
    const speed = game.flipspeed;
    const steps = [[20, 10], [10, 5], [0, 1]];
    for(const [limit, amount] of steps) {
        if(speed > limit) {
            game.flipspeed -= amount;
            return;
        }
    }

    for(const [limit, amount] of steps) {
        if(speed < -limit) {
            game.flipspeed += amount;
            return;
        }
    }
}

export function steerplayertowardmouse(game) {
    mouseAngle(game);
}

function stabilizeSide(game, player, direction, side) {
    for(const [limit, fast, slow] of STABILIZE_STEPS) {
        if(player.rotation * side > limit) {
            const step = game.flipspeed * direction > 20 ? fast : slow;
            player.rotation += direction * step;
            game.flipdegree += direction * step;

            return true;
        }
    }

    if(!(Math.round(player.rotation) * side > 0)) {
        return false;
    }

    game.flipdegree -= Math.round(player.rotation);
    if(direction > 0 || side > 0) {
        player.rotation = 0;
    }

    game.flipspeed = 0;

    return true;
}

function stabilize(game, direction) {
    const player = mc(game.root, "player");
    game.flipspeed += direction;
    if(stabilizeSide(game, player, direction, direction)) {
        return;
    }

    stabilizeSide(game, player, direction, -direction);
}

export function stabilizingbackflip(game) {
    stabilize(game, -1);
}

export function stabilizingfrontflip(game) {
    stabilize(game, 1);
}

function tubeTick(game) {
    if(game.tubepointcount > 0) {
        game.tubepointcount -= 1;
        return;
    }

    game.risklevel += 1;
    game.tubepoints += 1;
    for(const limit of [1000, 2000, 3000]) {
        if(game.tubepoints > limit) {
            game.tubepoints += 1;
        }
    }

    game.lowesttpc = lowestCount(game);
    game.defaulttubepointcount = easeDefault(game.defaulttubepointcount, game.lowesttpc);
    game.tubepointcount = game.defaulttubepointcount;
}

export function shootingthetubefunction(game) {
    game.shootingthetube = true;
    tubeTick(game);
    if(!(game.tubepoints > 0)) {
        return;
    }

    game.pointsPopupCount = game.tubepoints;
    if(game.wipeout == true) {
        game.pointsPopupCount = 0;
    }

    const popup = showPopup(game, 100, -20);
    mc(popup, "flips_mc.flips_tf").text = "";
}
