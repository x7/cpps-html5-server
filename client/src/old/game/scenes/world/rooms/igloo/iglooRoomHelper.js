import Phaser from 'phaser';
import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { SCENE_INTERFACE_MAP } from '../../../sceneNames.js';
import { IGLOO_TYPES } from './iglooTypes.js';
import { getLayout, isSameLayout, loadThen, queueFurnitureAssets, showFurniture } from '../../../../../../shared/game/igloo/iglooFurniture.js';
import { setupFurnitureEditing } from './iglooFurnitureEdit.js';
import { keepPufflesInIgloo } from '../../../../puffles/puffleRoomHelper.js';
import { sendMovementPacket } from '../../../../../network/packets/penguin/movementPacket.js';

const IGLOO_PATH = "assets/world/rooms/igloo";
const IGLOO_LAYERS = ["background", "foreground", "door", "trigger"];

export const DEFAULT_IGLOO = { type: 1, music: 0, furniture: [] };

export function queueIglooAssets(scene, igloo) {
    for(const asset of getIglooAssets(igloo)) {
        scene.assetManager.load({ scene, ...asset });
    }

    queueFurnitureAssets(scene, igloo.furniture);
}

export function createIglooLayers(scene) {
    scene.iglooLayers = {};
    for(const name of IGLOO_LAYERS) {
        const image = scene.add.image(0, 0, getIglooKey(scene.igloo.type), name);
        image.setOrigin(0, 0);
        scene.iglooLayers[name] = image;
    }

    const { door, trigger } = scene.iglooLayers;
    trigger.alpha = 0.001;

    door.setInteractive({ hitArea: new Phaser.Geom.Rectangle(0, 0, 1520, 960), hitAreaCallback: isDoorHit, useHandCursor: true });
    door.on("pointerover", () => {
        door.setFrame("doorOver");
    });

    door.on("pointerout", () => {
        door.setFrame("door");
    });

    door.on("pointerup", () => {
        walkToDoor(scene);
    });

    showIglooType(scene);
    showIglooMusic(scene);
    setupFurnitureEditing(scene);
    showFurniture(scene, scene.igloo.furniture);
}

export function updateIgloo(scene, igloo) {
    queueIglooAssets(scene, igloo);
    loadThen(scene, () => {
        applyIgloo(scene, igloo);
    });
}

function applyIgloo(scene, igloo) {
    if(!scene.sys.isActive()) {
        return;
    }

    const previous = scene.igloo;
    scene.igloo = igloo;
    if(previous.type !== igloo.type) {
        showIglooType(scene);
        respawnClient(scene);
    }

    if(previous.music !== igloo.music) {
        showIglooMusic(scene);
    }

    if(!scene.furnitureEditing && !isSameLayout(getLayout(scene), igloo.furniture)) {
        showFurniture(scene, igloo.furniture);
    }
}

function showIglooType(scene) {
    const key = getIglooKey(scene.igloo.type);
    for(const [name, image] of Object.entries(scene.iglooLayers)) {
        setIglooLayer(image, key, name);
    }

    const trigger = scene.iglooLayers.trigger;
    scene.triggers = scene.triggers.filter(([other]) => other !== trigger);
    if(trigger.visible) {
        scene.triggers.push([trigger, () => {
            scene.sceneManager.launch(SCENE_INTERFACE_MAP);
        }]);
    }

    scene.collisionMap = scene.createCollisionMap(scene, 760, 480, getBlockKey(scene.igloo.type));
    scene.iglooAreasKey = getAreasKey(scene.igloo.type);
    keepPufflesInIgloo(scene);
}

function respawnClient(scene) {
    const client = scene.client;
    if(client?.getPenguinContainer() == null) {
        return;
    }

    const point = getPenguinSpawn(scene);
    scene.movementManager.cancelMovement(client);
    client.setX(point.x);
    client.setY(point.y);
    sendMovementPacket(point.x, point.y, client.pose);
}

// random walkable spot in the middle of the floor, same area puffles use
function getPenguinSpawn(scene) {
    const type = IGLOO_TYPES[scene.igloo.type];
    const [x, y] = type?.start ?? [760, 640];
    const area = type?.pet;
    if(area == null) {
        return { x, y };
    }

    for(let tries = 0; tries < 30; tries++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.sqrt(Math.random());
        const point = {
            x: Math.round(area[0] + Math.cos(angle) * dist * area[2] / 4),
            y: Math.round(area[1] + Math.sin(angle) * dist * area[3] / 4)
        };
        if(scene.collisionMap.isWalkable(point.x, point.y)) {
            return point;
        }
    }

    return { x, y };
}

function showIglooMusic(scene) {
    if(scene.music) {
        scene.music.destroy();
        scene.music = null;
    }

    if(scene.igloo.music > 0) {
        scene.playMusic(getMusicKey(scene.igloo.music));
    }
}

function setIglooLayer(image, key, name) {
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

function isDoorHit(hitArea, x, y, door) {
    const textures = door.scene.textures;
    for(const frame of ["door", "doorOver"]) {
        if(textures.getPixelAlpha(x, y, door.texture.key, frame) > 0) {
            return true;
        }
    }

    return false;
}

function walkToDoor(scene) {
    const door = IGLOO_TYPES[scene.igloo.type]?.door;
    if(door != null) {
        scene.roomMouseMovement.movePlayer(...door);
        return;
    }

    const trigger = scene.iglooLayers.trigger;
    if(trigger.visible) {
        const bounds = trigger.getBounds();
        scene.roomMouseMovement.movePlayer(bounds.centerX, bounds.centerY);
    }
}

function getIglooAssets(igloo) {
    const assets = [
        { type: ASSET_TYPES.MULTIATLAS, name: getIglooKey(igloo.type), paths: [`${IGLOO_PATH}/types/${igloo.type}.json`] },
        { type: ASSET_TYPES.IMAGE, name: getBlockKey(igloo.type), paths: [`${IGLOO_PATH}/types/${igloo.type}_block.png`] },
        { type: ASSET_TYPES.IMAGE, name: getAreasKey(igloo.type), paths: [`${IGLOO_PATH}/types/${igloo.type}_areas.png`] }
    ];

    if(igloo.music > 0) {
        assets.push({ type: ASSET_TYPES.AUDIO, name: getMusicKey(igloo.music), paths: [`${IGLOO_PATH}/music/${igloo.music}.mp3`] });
    }

    return assets;
}

function getIglooKey(type) {
    return `igloo_type_${type}`;
}

function getBlockKey(type) {
    return `igloo_type_${type}_block`;
}

function getAreasKey(type) {
    return `igloo_type_${type}_areas`;
}

function getMusicKey(music) {
    return `igloo_music_${music}`;
}
