import { getClip } from "../timeline/player/missingClip.js";
import { QUALITY_HIGH } from "./danceAnim.js";
import { SONGS } from "./danceSongs.js";
import Phaser from "phaser";

export const COLOUR_WHITE = 0xefefef;
const COLOUR_OFF_WHITE = 0xd9d9d9;
export const COLOUR_GREEN = 0xccff33;
export const COLOUR_YELLOW = 0xffff00;
export const COLOUR_LIGHT_ORANGE = 0xffcc00;
export const COLOUR_DARK_ORANGE = 0xff8810;
export const COLOUR_RED = 0xff4b33;
export const COLOUR_MAGENTA = 0xda00da;
export const COLOUR_PURPLE = 0x7a7ad4;
const COLOUR_DARKBLUE = 0x5a85b4;
const LIGHT_TRAIL_ALPHA = 0.45;
const LIGHT_TRAIL_FADE = 0.05;

const LIGHT_COLOURS = {
    1: [COLOUR_OFF_WHITE, COLOUR_WHITE, COLOUR_OFF_WHITE],
    2: [COLOUR_WHITE, COLOUR_GREEN, COLOUR_YELLOW],
    3: [COLOUR_GREEN, COLOUR_YELLOW, COLOUR_LIGHT_ORANGE],
    4: [COLOUR_YELLOW, COLOUR_LIGHT_ORANGE, COLOUR_DARK_ORANGE],
    5: [COLOUR_LIGHT_ORANGE, COLOUR_DARK_ORANGE, COLOUR_RED],
    6: [COLOUR_DARK_ORANGE, COLOUR_RED, COLOUR_DARK_ORANGE],
    8: [COLOUR_DARK_ORANGE, COLOUR_RED, COLOUR_MAGENTA],
    10: [COLOUR_MAGENTA, COLOUR_PURPLE, COLOUR_DARKBLUE]
};

export function setLightColours(animation, colours) {
    const lights = getClip(animation.movie, "background.lights");
    getClip(lights, "ambience").setTint(colours[1]);
    getClip(lights, "animation.light1").setTint(colours[1]);
    getClip(lights, "animation.light2").setTint(colours[2]);
    getClip(lights, "animation.light3").setTint(colours[0]);
}

function frameAt(total, fraction) {
    return Math.round(total * fraction);
}

export function updateBackground(animation) {
    const engine = animation.engine;
    const lights = getClip(animation.movie, "background.lights");
    if(animation.qualityMode !== QUALITY_HIGH) {
        lights.visible = false;
        return;
    }

    lights.visible = true;
    const bar = SONGS[engine.currentSong].millisPerBar;
    const elapsed = engine.elapsedTimeMillis;
    const speakerFrame = frameAt(getClip(animation.movie, "background.speakerLeft.animation").totalFrames, elapsed % (bar / 2) / bar * 2);
    getClip(animation.movie, "background.speakerLeft.animation").gotoAndStop(speakerFrame);
    getClip(animation.movie, "background.speakerRight.animation").gotoAndStop(speakerFrame);

    const beams = getClip(lights, "animation");
    beams.gotoAndStop(frameAt(beams.totalFrames, elapsed % (bar * 2) / bar / 2));
    setLightColours(animation, LIGHT_COLOURS[engine.currentMultiplier]);
    drawLightTrail(animation, lights, beams);
}

function drawLightTrail(animation, lights, beams) {
    const buffer = lightBuffer(animation);
    if(!beams.removed) {
        const inner = beams.inner;
        inner.setScale(2);
        inner.setAlpha(LIGHT_TRAIL_ALPHA);
        buffer.draw(inner, 0, 0);
        inner.setScale(1);
        inner.setAlpha(1);
    }

    buffer.erase(animation.fadeRect, 0, 0);
    buffer.render();
    if(getClip(lights, "buffer").removed) {
        lights.createEmpty("buffer", 100).inner.add(buffer);
    }
}

function lightBuffer(animation) {
    const scene = animation.engine.scene;
    if(animation.lightBuffer == null || animation.lightBuffer.scene == null) {
        animation.lightBuffer = scene.make.renderTexture({ x: 0, y: 0, width: scene.scale.width, height: scene.scale.height, add: false });
        animation.lightBuffer.setOrigin(0, 0);
        animation.lightBuffer.setScale(0.5);
    }

    if(animation.fadeRect == null) {
        animation.fadeRect = new Phaser.GameObjects.Rectangle(scene, 0, 0, scene.scale.width, scene.scale.height, 0xffffff, LIGHT_TRAIL_FADE);
        animation.fadeRect.setOrigin(0, 0);
    }

    return animation.lightBuffer;
}

export function updateDancefloor(animation) {
    const engine = animation.engine;
    const slow = animation.qualityMode !== QUALITY_HIGH;
    let colour = Math.round(engine.currentTimeMillis / (slow ? 2000 : 500)) % 3;
    if(colour === animation.lastColour) {
        return;
    }

    animation.lastColour = colour;
    const frames = dancefloorFrames(engine);
    const floor = getClip(animation.movie, "background.dancefloor");
    for(let column = 0; column < 6; column++) {
        for(let row = 0; row < 5; row++) {
            colour = nextFloorColour(colour, frames.length);
            getClip(floor, `light${row}${column}`).gotoAndStop(frames[colour]);
        }
    }
}

function nextFloorColour(colour, count) {
    let result = colour <= count ? colour + 1 : 0;
    if(Math.floor(Math.random() * 10) % 4 === 0) {
        result = result <= count ? result + 1 : 0;
    }

    return result;
}

function dancefloorFrames(engine) {
    const multiplier = engine.currentMultiplier;
    const limit = engine.isDancing ? Math.min(multiplier, 6) : 6;
    if(limit < 6) {
        return [multiplier, multiplier + 1, multiplier + 2];
    }

    const result = [];
    for(let i = 0; i < limit; i++) {
        result.push(Math.round(Math.random() * 1000) % limit + 2);
    }

    return result;
}
