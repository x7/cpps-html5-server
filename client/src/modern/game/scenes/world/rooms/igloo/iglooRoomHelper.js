import Phaser from "phaser";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { createFurnitureItem, getLayout, isSameLayout, loadThen, queueFurnitureAssets, showFurniture } from "../../../../../../shared/game/igloo/iglooFurniture";
import { roomManager } from "../../../../rooms/roomManager";
import { SCENE_MAP } from "../../../sceneNames";
import { isNewTriggerEntry } from "../../triggers/triggerHelper";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { IGLOO_BUILDINGS } from "./iglooBuildings";

const IGLOO_PATH = "assets/world/rooms/igloo";
const BUILDING_LAYERS = { base: -30, background: -20, door: -10, foreground: 999999, trigger: -5 };
const LOCATION_DEPTH = -40;
const FLOOR_DEPTH = -25;
const DAY_FRAME = "1";
const ROOM_SIZE = { width: 1520, height: 960 };

export const DEFAULT_IGLOO = { id: 0, building: 1, location: 1, flooring: 0, music: 0, furniture: [], locked: true, likes: 0 };

export function queueIglooAssets(scene, igloo) {
    for(const asset of getIglooAssets(igloo)) {
        scene.assetManager.load({ scene, ...asset });
    }

    queueFurnitureAssets(scene, igloo.furniture);
}

export function createIglooRoom(scene) {
    scene.iglooLocation = scene.add.image(0, 0, getLocationKey(scene.igloo.location), DAY_FRAME);
    scene.iglooLocation.setOrigin(0, 0);
    scene.iglooLocation.setDepth(LOCATION_DEPTH);

    scene.iglooFloor = scene.add.image(0, 0, "__MISSING");
    scene.iglooFloor.setOrigin(0, 0);
    scene.iglooFloor.setDepth(FLOOR_DEPTH);

    scene.iglooLayers = {};
    for(const [name, depth] of Object.entries(BUILDING_LAYERS)) {
        const image = scene.add.image(0, 0, getBuildingKey(scene.igloo.building), name);
        image.setOrigin(0, 0);
        image.setDepth(depth);
        scene.iglooLayers[name] = image;
    }

    setupDoor(scene);
    setupTrigger(scene);
    showIglooBuilding(scene);
    showIglooMusic(scene);
    showIglooFurniture(scene, scene.igloo.furniture);
}

export function updateIgloo(scene, igloo) {
    queueIglooAssets(scene, igloo);
    loadThen(scene, () => {
        applyIgloo(scene, igloo);
    });
}

export function setIglooEditing(scene, editing) {
    scene.editing = editing;
    roomManager.getRoom()?.setPlayersVisible(!editing);
}

export function getIglooAreasKey(scene) {
    return getAreasKey(scene.igloo.building);
}

export function showIglooFurniture(scene, furniture) {
    showFurniture(scene, furniture.map((item) => ({ ...item, placement: getRoomPlacement(item.placement) })));
}

export function getRoomPlacement(placement) {
    if(placement === 3) {
        return 1;
    }

    return placement;
}

function showIglooBuilding(scene) {
    const key = getBuildingKey(scene.igloo.building);
    for(const [name, image] of Object.entries(scene.iglooLayers)) {
        setLayer(image, key, name);
    }

    scene.iglooMasks = { door: createFrameMask(scene, key, "door"), trigger: createFrameMask(scene, key, "trigger") };
    scene.doorHovered = false;
    scene.iglooLocation.setTexture(getLocationKey(scene.igloo.location), DAY_FRAME);
    scene.iglooLayers.trigger.alpha = 0.001;
    scene.collisionMap = scene.createCollisionMap(scene, 760, 480, getBlockKey(scene.igloo.building));
    showIglooFloor(scene);
}

function showIglooFloor(scene) {
    const key = getIglooFloorTexture(scene, scene.igloo);
    scene.iglooFloor.visible = key != null;
    if(key != null) {
        scene.iglooFloor.setTexture(key);
    }
}

function getIglooFloorTexture(scene, igloo) {
    const { building, flooring } = igloo;
    const settings = IGLOO_BUILDINGS[getRenderedBuilding(building)];
    const floorKey = getFloorKey(flooring);
    if(flooring === 0 || !settings.floorMask || !scene.textures.exists(floorKey)) {
        return null;
    }

    const key = `igloo_floor_${building}_${flooring}`;
    if(!scene.textures.exists(key)) {
        createFloorTexture(scene, key, floorKey, String(settings.floorFrame), getFloorMaskKey(building));
    }

    return key;
}

export function createIglooPreview(scene, igloo, scale, view) {
    const x = view.x + (view.width - ROOM_SIZE.width * scale) / 2;
    const y = view.y + (view.height - ROOM_SIZE.height * scale) / 2;
    const preview = scene.add.container(x, y);
    preview.setScale(scale);
    addPreviewImage(preview, getLocationKey(igloo.location), DAY_FRAME, LOCATION_DEPTH);

    const floor = getIglooFloorTexture(scene, igloo);
    if(floor != null) {
        addPreviewImage(preview, floor, undefined, FLOOR_DEPTH);
    }

    for(const [name, depth] of Object.entries(BUILDING_LAYERS)) {
        if(name !== "trigger") {
            addPreviewImage(preview, getBuildingKey(igloo.building), name, depth);
        }
    }

    for(const data of igloo.furniture) {
        const item = createFurnitureItem(scene, { ...data, placement: getRoomPlacement(data.placement) });
        if(item != null) {
            preview.add(item.container);
        }
    }

    preview.sort("depth");

    const mask = new Phaser.GameObjects.Rectangle(scene, view.x, view.y, view.width, view.height, 0xFFFFFF);
    mask.setOrigin(0, 0);
    preview.enableFilters();
    preview.filters.external.addMask(mask);

    return preview;
}

function addPreviewImage(preview, key, frame, depth) {
    const scene = preview.scene;
    if(!scene.textures.exists(key) || (frame != null && !scene.textures.get(key).has(frame))) {
        return;
    }

    const image = scene.add.image(0, 0, key, frame);
    image.setOrigin(0, 0);
    image.setDepth(depth);
    preview.add(image);
}

export function showIglooMusic(scene) {
    if(scene.iglooMusic != null) {
        scene.audioManager.stop(scene.iglooMusic);
        scene.iglooMusic = null;
    }

    if(scene.igloo.music <= 0) {
        return;
    }

    scene.iglooMusic = getMusicKey(scene.igloo.music);
    scene.audioManager.play(scene.iglooMusic);
    scene.audioManager.setLoop(scene.iglooMusic, true);
}

function applyIgloo(scene, igloo) {
    if(!scene.sys.isActive()) {
        return;
    }

    const previous = scene.igloo;
    scene.igloo = igloo;
    if(previous.building !== igloo.building || previous.location !== igloo.location || previous.flooring !== igloo.flooring) {
        showIglooBuilding(scene);
    }

    if(previous.music !== igloo.music) {
        showIglooMusic(scene);
    }

    if(!scene.editing && !isSameLayout(getLayout(scene), igloo.furniture)) {
        showIglooFurniture(scene, igloo.furniture);
    }
}

function setupDoor(scene) {
    scene.doorHovered = false;
    scene.input.on("pointermove", (pointer) => {
        setDoorHover(scene, isOverDoor(scene, pointer));
    });

    scene.input.on("pointerup", (pointer) => {
        const trigger = scene.iglooMasks.trigger;
        if(trigger == null || !isOverDoor(scene, pointer)) {
            return;
        }

        scene.roomMouseMovementManager.movePlayer(trigger.centerX, trigger.centerY);
    });
}

function isOverDoor(scene, pointer) {
    const door = scene.iglooMasks?.door;

    return door != null && !scene.editing && door.contains(pointer.worldX, pointer.worldY);
}

function setDoorHover(scene, hovered) {
    if(scene.doorHovered === hovered) {
        return;
    }

    scene.doorHovered = hovered;
    const door = scene.iglooLayers.door;
    setLayer(door, door.texture.key, hovered ? "doorOver" : "door");
    scene.input.setDefaultCursor(hovered ? "pointer" : "default");
}

function setupTrigger(scene) {
    scene.physics.world.on("worldstep", () => {
        if(scene.movementManager == null) {
            return;
        }

        onWalkingTrigger(scene);
        const trigger = scene.iglooMasks?.trigger;
        if(trigger == null || !trigger.contains(scene.client.getX(), scene.client.getY())) {
            return;
        }

        if(!isNewTriggerEntry(scene, "igloo_map")) {
            return;
        }

        scene.sceneManager.launch(SCENE_MAP);
        scene.sceneManager.sendToTop(SCENE_MAP);
    });
}

function createFrameMask(scene, key, name) {
    const texture = scene.textures.get(key);
    if(!texture.has(name)) {
        return null;
    }

    const frame = texture.get(name);
    const { cutX, cutY, cutWidth: width, cutHeight: height } = frame;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(frame.source.image, cutX, cutY, width, height, 0, 0, width, height);

    const pixels = ctx.getImageData(0, 0, width, height).data;
    const left = frame.x;
    const top = frame.y;

    return {
        centerX: left + width / 2,
        centerY: top + height / 2,
        contains(x, y) {
            const px = Math.floor(x - left);
            const py = Math.floor(y - top);
            if(px < 0 || py < 0 || px >= width || py >= height) {
                return false;
            }

            return pixels[(py * width + px) * 4 + 3] > 0;
        }
    };
}

function setLayer(image, key, name) {
    const texture = image.scene.textures.get(key);
    image.visible = texture.has(name);
    if(image.input) {
        image.input.enabled = image.visible;
    }

    if(!image.visible) {
        return;
    }

    image.setTexture(key, name);
}

function createFloorTexture(scene, key, floorKey, frameName, maskKey) {
    const canvas = scene.textures.createCanvas(key, 1520, 960);
    const ctx = canvas.getContext();
    const frame = scene.textures.getFrame(floorKey, frameName) ?? scene.textures.getFrame(floorKey, "1");
    ctx.drawImage(frame.source.image, frame.cutX, frame.cutY, frame.cutWidth, frame.cutHeight, frame.x, frame.y, frame.cutWidth, frame.cutHeight);

    ctx.globalCompositeOperation = "destination-in";
    ctx.drawImage(scene.textures.get(maskKey).getSourceImage(), 0, 0);
    canvas.refresh();
}

function getIglooAssets(igloo) {
    const { location, flooring, music } = igloo;
    const building = getRenderedBuilding(igloo.building);
    const path = `${IGLOO_PATH}/buildings/${building}`;
    const assets = [
        { type: ASSET_TYPES.MULTIATLAS, name: getBuildingKey(building), paths: [`${path}.json`] },
        { type: ASSET_TYPES.IMAGE, name: getBlockKey(building), paths: [`${path}_block.png`] },
        { type: ASSET_TYPES.IMAGE, name: getAreasKey(building), paths: [`${path}_areas.png`] },
        { type: ASSET_TYPES.MULTIATLAS, name: getLocationKey(location), paths: [`${IGLOO_PATH}/locations/${location}.json`] }
    ];

    if(IGLOO_BUILDINGS[building].floorMask) {
        assets.push({ type: ASSET_TYPES.IMAGE, name: getFloorMaskKey(building), paths: [`${path}_floor.png`] });
    }

    if(flooring > 0) {
        assets.push({ type: ASSET_TYPES.MULTIATLAS, name: getFloorKey(flooring), paths: [`${IGLOO_PATH}/floors/${flooring}.json`] });
    }

    if(music > 0) {
        assets.push({ type: ASSET_TYPES.AUDIO, name: getMusicKey(music), paths: [`${IGLOO_PATH}/music/${music}.mp3`] });
    }

    return assets;
}

function getRenderedBuilding(id) {
    if(IGLOO_BUILDINGS[id] == null) {
        return DEFAULT_IGLOO.building;
    }

    return id;
}

function getBuildingKey(id) {
    return `igloo_building_${getRenderedBuilding(id)}`;
}

function getBlockKey(id) {
    return `${getBuildingKey(id)}_block`;
}

function getAreasKey(id) {
    return `${getBuildingKey(id)}_areas`;
}

function getFloorMaskKey(id) {
    return `${getBuildingKey(id)}_floor`;
}

function getLocationKey(id) {
    return `igloo_location_${id}`;
}

function getFloorKey(id) {
    return `igloo_flooring_${id}`;
}

function getMusicKey(id) {
    return `igloo_music_${id}`;
}

export function getPetArea(scene) {
    return IGLOO_BUILDINGS[getRenderedBuilding(scene.igloo.building)].pet;
}
