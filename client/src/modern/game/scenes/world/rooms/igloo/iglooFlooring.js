import { getFloorMaskKey, getFlooringKey, getFlooringShape } from "./iglooAssets.js";

export function getFloorTexture(scene, igloo) {
    const { building, flooring } = igloo;
    if(flooring === 0 || !scene.textures.exists(getFlooringKey(flooring))) {
        return null;
    }

    const key = `igloo_floor_${building}_${flooring}`;
    if(!scene.textures.exists(key)) {
        drawFloorTexture(scene, key, building, flooring);
    }

    return key;
}

function drawFloorTexture(scene, key, building, flooring) {
    const canvas = scene.textures.createCanvas(key, scene.scale.width, scene.scale.height);
    const context = canvas.getContext();
    const { source, cutX, cutY, cutWidth, cutHeight, x, y } = getFlooringFrame(scene, building, flooring);
    context.drawImage(source.image, cutX, cutY, cutWidth, cutHeight, x, y, cutWidth, cutHeight);

    context.globalCompositeOperation = "destination-in";
    context.drawImage(scene.textures.get(getFloorMaskKey(building)).getSourceImage(), 0, 0);
    canvas.refresh();
}

function getFlooringFrame(scene, building, flooring) {
    const key = getFlooringKey(flooring);

    return scene.textures.getFrame(key, String(getFlooringShape(building))) ?? scene.textures.getFrame(key, "1");
}
