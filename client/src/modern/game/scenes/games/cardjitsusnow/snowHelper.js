import { playSound } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";

export const SNOW_MOVIE = {
    assetKey: "cardjitsusnow_",
    assetPath: "assets/games/cardjitsusnow",
    options: { masks: "groups", tints: "folded" }
};

export const STAGE_WIDTH = 1728;
export const STAGE_HEIGHT = 1080;
export const MOVIE_X = -9;
export const TUSK_MAP = "cave";

const MOVIE_SCALE = 8 / 9;
const TILE_SIZE = 400 / 3;
const BOARD_X = 160;
const BOARD_Y = 440 / 3;
const ART_SCALE = 4 / 3;
const FRAME_TIME = 67;

export function toCanvas(x, y) {
    return { x: (x + MOVIE_X) * MOVIE_SCALE, y: y * MOVIE_SCALE };
}

export function pullBack(progress) {
    return progress * (5 * progress - 2) / 3;
}

export function wait(scene, time) {
    return new Promise((resolve) => {
        scene.time.delayedCall(time, resolve);
    });
}

export function tween(scene, target, duration, values, ease = "Linear") {
    return new Promise((resolve) => {
        scene.tweens.add({ targets: target, duration: duration, ease: ease, ...values, onComplete: resolve });
    });
}

export function playFrames(scene, clip, from, to, { fps = 24, duration = null } = {}) {
    clip.frameTween?.stop();
    const start = findFrame(clip, from);
    const end = findFrame(clip, to);
    clip.gotoAndStop(start);

    return new Promise((resolve) => {
        clip.frameTween = scene.tweens.addCounter({
            from: start,
            to: end,
            duration: duration ?? (end - start) * 1000 / fps,
            onUpdate: (counter) => {
                if(!clip.removed) {
                    clip.gotoAndStop(Math.round(counter.getValue()));
                }
            },
            onStop: resolve,
            onComplete: resolve
        });
    });
}

function findFrame(clip, frame) {
    if(typeof frame === "number") {
        return frame;
    }

    clip.gotoAndStop(frame);

    return clip.frame;
}

export function addButton(scene, clip, onClick, sound = null) {
    const show = (state) => () => {
        clip.gotoAndStop(state);
    };
    clip.gotoAndStop("up");
    clip.onRollOver = show("over");
    clip.onRollOut = show("up");
    clip.onPress = show("down");
    clip.onRelease = () => {
        clip.gotoAndStop("over");
        if(sound != null) {
            playSound(scene, sound);
        }

        onClick();
    };
}

export function removeButton(clip) {
    clip.onRollOver = null;
    clip.onRollOut = null;
    clip.onPress = null;
    clip.onRelease = null;
}

// board sprites

export function findTile({ x, y }) {
    return { x: Math.floor((x - BOARD_X) / TILE_SIZE), y: Math.floor((y - BOARD_Y) / TILE_SIZE) };
}

export function addBoardSprite(scene, group, name, x, y) {
    const sprite = scene.add.sprite(0, 0, SNOW_MOVIE.assetKey + group, `${name}/01`);
    sprite.setScale(ART_SCALE);
    moveBoardSprite(sprite, x, y);

    return sprite;
}

export function moveBoardSprite(sprite, x, y) {
    sprite.setPosition((x + 0.5) * TILE_SIZE + BOARD_X, (y + 1) * TILE_SIZE + BOARD_Y);
    sprite.setDepth(y);
}

export function playSprite(sprite, name, { loop = false, duration = null, first = 0, count = Infinity } = {}) {
    const key = `${name}${first}`;
    if(!sprite.anims.exists(key)) {
        const frames = getFrames(sprite, name).slice(first, first + count);
        sprite.anims.create({ key: key, frames: frames, frameRate: 1000 / FRAME_TIME });
    }

    const settings = { key: key, repeat: loop ? -1 : 0 };
    if(duration != null) {
        settings.duration = duration;
        settings.frameRate = null;
    }

    sprite.play(settings);

    return waitForSprite(sprite);
}

function getFrames(sprite, name) {
    const names = sprite.texture.getFrameNames().filter((frame) => frame.startsWith(`${name}/`));

    return names.sort().map((frame) => ({ key: sprite.texture.key, frame: frame }));
}

function waitForSprite(sprite) {
    const events = ["animationcomplete", "animationstop", "destroy"];

    return new Promise((resolve) => {
        const finish = () => {
            for(const event of events) {
                sprite.off(event, finish);
            }

            resolve();
        };

        for(const event of events) {
            sprite.on(event, finish);
        }
    });
}

export async function playEffect(scene, group, name, tile, { time = null, hold = 0, flipX = false, flipY = false, ...options } = {}) {
    const sprite = addBoardSprite(scene, group, name, tile.x, tile.y);
    sprite.setFlip(flipX, flipY);

    const finished = playSprite(sprite, name, { loop: time != null, ...options });
    await (time == null ? finished : wait(scene, time));
    if(hold > 0) {
        await wait(scene, hold);
    }

    sprite.destroy();
}

export function addGreyTexture(scene, key, frameName) {
    const greyKey = `${SNOW_MOVIE.assetKey}grey_${key}`;
    if(scene.textures.exists(greyKey)) {
        return greyKey;
    }

    const frame = scene.textures.getFrame(key, frameName);
    const canvas = scene.textures.createCanvas(greyKey, frame.realWidth, frame.realHeight);
    canvas.drawFrame(key, frameName, frame.x, frame.y);
    const pixels = canvas.context.getImageData(0, 0, canvas.width, canvas.height);
    for(let i = 0; i < pixels.data.length; i += 4) {
        const [red, green, blue] = pixels.data.subarray(i, i + 3);
        pixels.data.fill(toGrey(red, green, blue), i, i + 3);
    }

    canvas.context.putImageData(pixels, 0, 0);
    canvas.refresh();

    return greyKey;
}

export function toGrey(red, green, blue) {
    return Math.round(red * 0.3 + green * 0.59 + blue * 0.11);
}
