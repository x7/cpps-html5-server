import shop from "../../../gamedata/games/systemdefender/shop.json";
import { earnStamp } from "../../../minigames/gameStamps.js";
import { playSound } from "../movie/movieGameHelper.js";
import { getBounds } from "../movie/moviePlayer.js";
import { hitEnemies } from "./defenderEnemies.js";
import { finishBuying } from "./defenderHud.js";

const CELL_SIZE = 42;
const BUILD_TIME = 1900;
const ALL_SPOTS_STAMP = 308;

export function findBuildSpots(points) {
    return new Set(points.map(({ x, y }) => getSpotName(snap(x + CELL_SIZE / 2), snap(y + CELL_SIZE / 2))));
}

function getSpotName(x, y) {
    return `${x},${y}`;
}

function snap(position) {
    const half = CELL_SIZE / 2;

    return Math.round((position - half) / CELL_SIZE) * CELL_SIZE + half;
}

export function getMouseCell(game) {
    const { x, y } = game.engine.mouse;

    return { x: snap(x), y: snap(y) };
}

export function holdTower(game, type, button) {
    const rangeClip = game.engine.attach("rangeIndicator", null, game.engine.nextLayer);
    const tower = {
        type: type,
        clip: addTowerClip(game, type, 0),
        rangeClip: rangeClip,
        upgrades: 0,
        readyAt: 0,
        lastShot: -Infinity,
        glowing: false
    };
    tower.clip.child("tower").stop();
    setRange(tower);
    game.heldTower = { tower: tower, button: button, heldSince: game.time };
    showBuildSpots(game, "fadein");
    moveHeldTower(game);
}

function addTowerClip(game, type, upgrades) {
    const holder = game.engine.child("towers");
    const view = shop[type].view + (upgrades || "");

    return holder.attach(view, null, holder.nextLayer);
}

function setRange(tower) {
    const { range } = getStats(tower);
    const circle = tower.rangeClip.child("range");
    circle.width = range * 2;
    circle.height = range * 2;
}

function getStats(tower) {
    return shop[tower.type].levels[tower.upgrades];
}

export function canUpgrade(tower) {
    return tower.upgrades < shop[tower.type].levels.length - 1;
}

function showBuildSpots(game, label) {
    for(const spot of game.board.child("dropZones_mc").children) {
        spot.gotoAndPlay(label);
    }
}

export function moveHeldTower(game) {
    if(game.heldTower == null) {
        return;
    }

    const { clip, rangeClip } = game.heldTower.tower;
    const { x, y } = getMouseCell(game);
    clip.setPosition(x, y);
    rangeClip.setPosition(x, y);
    rangeClip.child("rangeBox").gotoAndStop(game.buildSpots.has(getSpotName(x, y)) ? "droppable" : "noDrop");
}

export function placeHeldTower(game) {
    if(game.heldTower == null) {
        return;
    }

    const { tower, button, heldSince } = game.heldTower;
    const justPicked = game.time - heldSince <= 500;
    if(justPicked || isMouseOver(game, button)) {
        return;
    }

    moveHeldTower(game);
    game.heldTower = null;
    showBuildSpots(game, "fadeout");
    if(!game.buildSpots.delete(getSpotName(tower.clip.x, tower.clip.y))) {
        removeTower(tower);
        finishBuying(game, 0);

        return;
    }

    buildTower(game, tower);
}

function isMouseOver(game, button) {
    const { x, y } = game.scene.movie.mouse;
    const [left, top, right, bottom] = getBounds(button);

    return x >= left && x <= right && y >= top && y <= bottom;
}

function buildTower(game, tower) {
    const { clip, rangeClip } = tower;
    const glowHolder = game.engine.child("towers.glow");
    tower.glow = glowHolder.attach("upgradeGlow", null, glowHolder.nextLayer);
    tower.glow.setPosition(clip.x - CELL_SIZE / 2, clip.y - CELL_SIZE / 2);
    tower.readyAt = game.time + BUILD_TIME;
    rangeClip.visible = false;
    rangeClip.child("rangeBox").visible = false;
    clip.child("tower").play();
    addRangeToggle(tower);

    game.towers.push(tower);
    game.towersBuilt++;
    playSound(game.scene, "towerDropped");
    finishBuying(game, shop[tower.type].cost);
    if(game.buildSpots.size === 0) {
        earnStamp(ALL_SPOTS_STAMP);
    }
}

function addRangeToggle({ clip, rangeClip }) {
    clip.onRelease = () => {
        rangeClip.visible = !rangeClip.visible;
    };
    clip.onRollOut = () => {
        rangeClip.visible = false;
    };
}

export function upgradeTower(game, tower) {
    const { x, y } = tower.clip;
    tower.clip.remove();
    tower.upgrades++;
    game.hasUpgraded = true;
    tower.readyAt = game.time + BUILD_TIME;
    tower.clip = addTowerClip(game, tower.type, tower.upgrades);
    tower.clip.setPosition(x, y);
    tower.rangeClip.visible = false;
    setRange(tower);
    addRangeToggle(tower);
}

export function showUpgradeGlow(game) {
    for(const tower of game.towers.filter((tower) => canUpgrade(tower) && !tower.glowing)) {
        tower.glowing = true;
        tower.glow.gotoAndPlay("fadeIn");
    }
}

export function hideUpgradeGlow(game) {
    for(const tower of game.towers.filter(({ glowing }) => glowing)) {
        tower.glowing = false;
        tower.glow.gotoAndPlay("fadeOut");
    }
}

export function fireTowers(game) {
    const targets = game.enemies.filter((enemy) => !enemy.arrived).map((enemy) => enemy.clip);
    for(const tower of game.towers.filter(({ readyAt }) => game.time >= readyAt)) {
        const target = targets.find(({ x, y }) => Math.hypot(x - tower.clip.x, y - tower.clip.y) <= getStats(tower).range);
        if(target != null) {
            aimTower(tower, target);
            shootTarget(game, tower, target);
        }
    }
}

// the turning frames start at 50, one for every 22.5 degrees
function aimTower({ clip }, target) {
    const angle = Math.atan2(target.x - clip.x, target.y - clip.y) * 180 / Math.PI - 90;
    const turn = angle < 0 ? angle + 360 : angle;
    clip.child("tower").gotoAndStop(Math.round(50 + turn / 22.5));
}

function shootTarget(game, tower, target) {
    const { damage, reload } = getStats(tower);
    if(game.time - tower.lastShot < reload) {
        return;
    }

    tower.lastShot = game.time;
    for(const name of ["shoot", "shoot1", "shoot2", "shoot3", "shoot4"]) {
        tower.clip.child(`tower.${name}`)?.gotoAndPlay(1);
    }

    playSound(game.scene, shop[tower.type].sound);
    hitEnemies(game, target, damage);
}

export function removeTowers(game) {
    const held = game.heldTower == null ? [] : [game.heldTower.tower];
    for(const tower of [...game.towers, ...held]) {
        removeTower(tower);
    }

    game.heldTower = null;
}

function removeTower({ clip, rangeClip, glow }) {
    clip.remove();
    rangeClip.remove();
    glow?.remove();
}
