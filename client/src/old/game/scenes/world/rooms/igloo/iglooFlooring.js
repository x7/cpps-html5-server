import Phaser from 'phaser';
import iglooTypes from '../../../../gamedata/world/iglooTypes.json';
import { getFloorFrame, getFloorKey, getFlooringKey } from './iglooAssets.js';

const LIGHTS = "lights";
const LIGHT_DELAY = 23 / 24 * 1000;

export function showIglooFlooring(scene) {
    scene.flooringLayer?.destroy(true);
    scene.flooringLayer = null;
    scene.flooringLights?.remove();
    scene.flooringLights = null;

    const { type, flooring } = scene.igloo;
    if(flooring === 0) {
        return;
    }

    const layer = scene.add.container(0, 0);
    const floorKey = getFloorKey(type);
    const flooringKey = getFlooringKey(flooring, getFloorFrame(type));
    iglooTypes[type].floors.forEach((spots, idx) => {
        const mask = scene.make.image({ x: 0, y: 0, key: floorKey, frame: `mask/${idx + 1}` }, false);
        mask.setOrigin(0, 0);
        for(const spot of spots) {
            layer.add(addFloor(scene, flooringKey, spot, mask));
        }
    });

    if(scene.textures.get(floorKey).has("above")) {
        const above = scene.add.image(0, 0, floorKey, "above");
        above.setOrigin(0, 0);
        layer.add(above);
    }

    scene.children.moveAbove(layer, scene.iglooLayers.background);
    scene.flooringLayer = layer;
    startLights(scene, flooringKey);
}

function startLights(scene, key) {
    const lights = scene.textures.get(key).getFrameNames().filter((name) => name.startsWith(LIGHTS));
    if(lights.length === 0) {
        return;
    }

    const floors = scene.flooringLayer.list.filter((image) => image.texture.key === key);
    scene.flooringLights = scene.time.addEvent({
        delay: LIGHT_DELAY,
        loop: true,
        callback: () => {
            for(const floor of floors) {
                floor.setFrame(Phaser.Utils.Array.GetRandom(lights));
            }
        }
    });
}

function getFloorName(scene, key) {
    if(scene.textures.get(key).has(`${LIGHTS}/1`)) {
        return `${LIGHTS}/1`;
    }

    return "floor";
}

function addFloor(scene, key, spot, mask) {
    const floor = scene.add.image(spot.x, spot.y, key, getFloorName(scene, key));
    floor.setOrigin(0, 0);
    floor.setScale(spot.scaleX, spot.scaleY);
    floor.enableFilters();
    floor.filters.external.addMask(mask);

    return floor;
}
