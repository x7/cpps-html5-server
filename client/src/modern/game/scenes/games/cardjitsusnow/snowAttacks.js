import { playSound } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { addBoardSprite, moveBoardSprite, playEffect, playSprite, tween, wait } from "./snowHelper.js";

const COLUMNS = 9;
const ROWS = 5;

export async function playAttack(scene, attacker, target) {
    const attacks = { water: attackWithWater, snow: attackWithSnow, fire: attackWithFire, sly: attackWithSly, scrap: attackWithScrap, tank: attackWithTank };
    await wait(scene, 250);
    await attacks[attacker.kind](scene, attacker, target.getTileNear(attacker.tile));
}

function startAttack(scene, attacker, facesTarget) {
    attacker.attacking = attacker.act("attack");
    attacker.sprite.setFlipX(facesTarget);
}

// ninjas

async function attackWithWater(scene, ninja, tile) {
    startAttack(scene, ninja, ninja.tile.x > tile.x);
    await wait(scene, 450);
    playSound(scene, "attack_water");
}

async function attackWithSnow(scene, ninja, tile) {
    playSound(scene, "attack_snow");
    startAttack(scene, ninja, ninja.tile.x > tile.x);
    await wait(scene, 300);
    await throwSnow(scene, ninja, tile);
    throwSnow(scene, ninja, tile);
}

async function throwSnow(scene, ninja, tile) {
    const { x, y } = ninja.tile;
    const isBehind = tile.x < x;
    const isBelow = tile.y > y;
    const offsetX = isBehind ? 0.5 : 0;
    const offsetY = isBelow ? 0.5 : 1.2;
    const sprite = addBoardSprite(scene, "snow", getSnowProjectile(ninja.tile, tile), x + offsetX, y + offsetY);
    sprite.setFlip(isBehind, isBelow);
    await slideSprite(scene, sprite, { x: x + offsetX, y: y + offsetY }, { x: tile.x + offsetX, y: tile.y + offsetY }, 200);
    sprite.destroy();
}

function getSnowProjectile(from, to) {
    if(from.y === to.y) {
        return "snow_projectile_side";
    }

    return from.x === to.x ? "snow_projectile_up" : "snow_projectile_angle";
}

function slideSprite(scene, sprite, from, to, time) {
    const position = { ...from };
    playSprite(sprite, sprite.frame.name.split("/")[0], { loop: true });

    return tween(scene, position, time, { ...to, onUpdate: () => moveBoardSprite(sprite, position.x, position.y) });
}

async function attackWithFire(scene, ninja, tile) {
    playSound(scene, "attack_fire");
    startAttack(scene, ninja, ninja.tile.x > tile.x);
    await wait(scene, 1450);

    const { x, y } = ninja.tile;
    const isBehind = tile.x < x;
    playEffect(scene, "fire", getFireProjectile(tile.x - x, tile.y - y), { x: isBehind ? x - 1.5 : x, y: y }, { time: 250, flipX: isBehind });
}

function getFireProjectile(x, y) {
    const distance = Math.abs(x) + Math.abs(y) === 1 ? "" : "_far";
    if(y === 0) {
        return `fire_projectile_side${distance}`;
    }

    const direction = y > 0 ? "down" : "up";

    return x === 0 ? `fire_projectile_${direction}${distance}` : `fire_projectile_${direction}_side`;
}

// snowmen

async function attackWithSly(scene, sly, tile) {
    playSound(scene, "attack_sly");
    startAttack(scene, sly, sly.tile.x < tile.x);
    await wait(scene, 1450);

    const { x, y } = sly.tile;
    const from = x > tile.x ? { x: x + 0.5, y: y - 0.2 } : sly.tile;
    const sprite = addBoardSprite(scene, "sly", "sly_projectile", from.x, from.y);
    await slideSprite(scene, sprite, from, tile, 500);
    sprite.destroy();
    playSound(scene, "impact_sly");
    explode(scene, tile);
}

async function attackWithScrap(scene, scrap, tile) {
    const { x, y } = scrap.tile;
    startAttack(scene, scrap, x < tile.x);
    await wait(scene, 700);
    playSound(scene, "attack_scrap");
    await wait(scene, 900 + 100 * (Math.abs(x - tile.x) + Math.abs(y - tile.y)));
    playSound(scene, "impact_scrap");
    playEffect(scene, "scrap", "scrap_impact", tile, { time: 400 });
}

export async function throwScraps(scene, tile) {
    for(const x of [-1, 0, 1]) {
        for(const y of [-1, 0, 1]) {
            throwScrap(scene, tile, x, y);
        }
    }

    await wait(scene, 400);
    playSound(scene, "impact_scrap");
}

function throwScrap(scene, tile, x, y) {
    const target = { x: tile.x + x, y: tile.y + y * 0.8 };
    if((x === 0 && y === 0) || target.x < 0 || target.x > COLUMNS - 1 || target.y < 0 || target.y > ROWS - 1) {
        return;
    }

    const names = { side: y === 0, up: x === 0, angle: x !== 0 && y !== 0 };
    const direction = Object.keys(names).find((name) => names[name]);
    const from = { x: tile.x - 0.75, y: tile.y + 0.5 };
    const sprite = addBoardSprite(scene, "scrap", `scrap_projectile_${direction}`, from.x, from.y);
    slideSprite(scene, sprite, from, { x: target.x - 0.75, y: target.y + 0.5 }, 180);
    scene.time.delayedCall(400, () => sprite.destroy());
}

export async function hitField(scene, tile) {
    for(const x of [-1, 0, 1]) {
        for(const y of [-1, 0, 1]) {
            hitFieldTile(scene, { x: tile.x + x, y: tile.y + y });
        }
    }

    await wait(scene, 350);
}

function hitFieldTile(scene, tile) {
    if(tile.x < 0 || tile.x >= COLUMNS || tile.y < 0 || tile.y >= ROWS) {
        return;
    }

    flashTile(scene, tile, 350);
    playEffect(scene, "scrap", "scrap_field", tile, { time: 350 });
}

function flashTile(scene, { x, y }, time) {
    playEffect(scene, "hud", "tile_attack", { x: x, y: y - 0.0002 }, { time: time });
}

async function attackWithTank(scene, tank, tile) {
    playSound(scene, "attack_tank");
    startAttack(scene, tank, tank.tile.x < tile.x);
    await wait(scene, 150);
}

export async function swipe(scene, { x, y, sideways, tiles }) {
    const position = { x: x + 0.0005, y: (sideways ? y + 1 : y) + 0.005 };
    playEffect(scene, "tank", sideways ? "tank_swipe_side" : "tank_swipe_up", position, { duration: 400 });
    for(const [tileX, tileY] of tiles) {
        flashTile(scene, { x: tileX, y: tileY }, 250);
    }

    await wait(scene, 250);
}

export function explode(scene, { x, y }) {
    playEffect(scene, "effects", "explosion", { x: x, y: y + 0.0005 }, { duration: 104, hold: 296 });
}

// power cards

export async function playPowerCard(scene, ninja, tile) {
    const beams = { fire: castFire, water: castWater, snow: castSnow };
    const powerTime = { fire: 1000, water: 650, snow: 450 };
    ninja.act("power");
    playSound(scene, `power_card_${ninja.kind}`);
    await wait(scene, powerTime[ninja.kind]);
    await beams[ninja.kind](scene, ninja, tile);
}

export function dropCard(scene, element, { x, y }) {
    if(element === "fire") {
        return playEffect(scene, "fire", "fire_impact", { x: x, y: y + 1 }, { duration: 1060 });
    }

    if(element === "water") {
        return playEffect(scene, "water", "water_impact", { x: x, y: y + 1.4 }, { duration: 1700 });
    }

    const place = { x: x, y: y + 1 };

    return playEffect(scene, "snow", "snow_impact", place).then(() => playEffect(scene, "snow", "snow_impact_end", place));
}

async function castFire(scene, ninja, tile) {
    playEffect(scene, "fire", "fire_beam", ninja.tile, { time: 1550 });
    await wait(scene, 200);
    dropCard(scene, "fire", tile);
    await wait(scene, 1350);
}

async function castWater(scene, ninja, tile) {
    playEffect(scene, "water", "water_beam", ninja.tile, { time: 1150 });
    await wait(scene, 200);
    dropCard(scene, "water", tile);
    await wait(scene, 1800);
}

async function castSnow(scene, ninja, tile) {
    const { x, y } = ninja.tile;
    playEffect(scene, "snow", "snow_beam", { x: x, y: y + 0.55 }, { time: 1150 });
    scene.time.delayedCall(1200, () => playSound(scene, "impact_igloo"));
    dropCard(scene, "snow", tile);
    await wait(scene, 2000);
}
