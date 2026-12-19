import Phaser from "phaser";
import { getFloorMaskKey, getFlooringKey, getFlooringShape, getLightsKey } from "./iglooAssets.js";

const LIGHT_DELAY = 23 / 24 * 1000;

export function getFloorTexture(scene, igloo) {
    const { building, flooring } = igloo;
    if(flooring === 0 || !scene.textures.exists(getFlooringKey(flooring))) {
        return null;
    }

    const key = `igloo_floor_${building}_${flooring}`;
    if(!scene.textures.exists(key)) {
        const canvas = scene.textures.createCanvas(key, scene.scale.width, scene.scale.height);
        drawFloor(scene, canvas, building, getFlooringFrame(scene, building, flooring));
    }

    return key;
}

export function startFloorLights(scene, igloo) {
    scene.floorLights?.remove();
    scene.floorLights = null;

    const { building, flooring } = igloo;
    const lightsKey = getLightsKey(flooring, getFlooringShape(building));
    if(!scene.textures.exists(lightsKey)) {
        return null;
    }

    const key = `igloo_floor_lights_${building}`;
    const canvas = scene.textures.exists(key) ? scene.textures.get(key) : scene.textures.createCanvas(key, scene.scale.width, scene.scale.height);
    const lights = scene.textures.get(lightsKey).getFrameNames();
    const switchLights = () => {
        drawFloor(scene, canvas, building, scene.textures.getFrame(lightsKey, Phaser.Utils.Array.GetRandom(lights)));
    };

    switchLights();
    scene.floorLights = scene.time.addEvent({ delay: LIGHT_DELAY, loop: true, callback: switchLights });

    return key;
}

function drawFloor(scene, canvas, building, frame) {
    const context = canvas.getContext();
    const { source, cutX, cutY, cutWidth, cutHeight, x, y } = frame;
    context.globalCompositeOperation = "source-over";
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(source.image, cutX, cutY, cutWidth, cutHeight, x, y, cutWidth, cutHeight);

    context.globalCompositeOperation = "destination-in";
    context.drawImage(scene.textures.get(getFloorMaskKey(building)).getSourceImage(), 0, 0);
    canvas.refresh();
}

function getFlooringFrame(scene, building, flooring) {
    const key = getFlooringKey(flooring);

    return scene.textures.getFrame(key, String(getFlooringShape(building))) ?? scene.textures.getFrame(key, "1");
}
