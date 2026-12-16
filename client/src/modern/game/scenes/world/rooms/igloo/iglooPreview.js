import Phaser from "phaser";
import { createFurnitureItem } from "../../../../../../shared/game/igloo/iglooFurniture.js";
import { addIglooImage } from "../../../../../../shared/game/igloo/iglooLayers.js";
import { getBuildingKey, getLocationKey } from "./iglooAssets.js";
import { getFloorTexture } from "./iglooFlooring.js";
import { BUILDING_LAYERS, DAYTIME_FRAME, getLayerDepth, getRoomPlacement } from "./iglooRoomHelper.js";

export function createIglooPreview(scene, igloo, scale, view) {
    const x = view.x + (view.width - scene.scale.width * scale) / 2;
    const y = view.y + (view.height - scene.scale.height * scale) / 2;
    const preview = scene.add.container(x, y);
    preview.setScale(scale);
    addPreviewRoom(preview, igloo);
    addPreviewFurniture(preview, igloo.furniture);
    preview.sort("depth");
    addPreviewMask(preview, view);

    return preview;
}

function addPreviewRoom(preview, igloo) {
    addPreviewImage(preview, getLocationKey(igloo.location), DAYTIME_FRAME, getLayerDepth("location"));

    const floorTexture = getFloorTexture(preview.scene, igloo);
    if(floorTexture != null) {
        addPreviewImage(preview, floorTexture, "__BASE", getLayerDepth("flooring"));
    }

    for(const name of BUILDING_LAYERS.filter((layer) => layer !== "trigger")) {
        addPreviewImage(preview, getBuildingKey(igloo.building), name, getLayerDepth(name));
    }
}

function addPreviewImage(preview, key, frame, depth) {
    const { textures } = preview.scene;
    if(!textures.exists(key) || !textures.get(key).has(frame)) {
        return;
    }

    const image = addIglooImage(preview.scene, key, frame);
    image.setDepth(depth);
    preview.add(image);
}

function addPreviewFurniture(preview, furniture) {
    for(const data of furniture) {
        const item = createFurnitureItem(preview.scene, { ...data, placement: getRoomPlacement(data.placement) });
        if(item != null) {
            preview.add(item.container);
        }
    }
}

function addPreviewMask(preview, view) {
    const mask = new Phaser.GameObjects.Rectangle(preview.scene, view.x, view.y, view.width, view.height, 0xFFFFFF);
    mask.setOrigin(0, 0);
    preview.enableFilters();
    preview.filters.external.addMask(mask);
}
