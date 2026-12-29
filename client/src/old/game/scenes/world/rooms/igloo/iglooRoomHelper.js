import { getLayout, isSameLayout, loadThen, showFurniture } from '../../../../../../shared/game/igloo/iglooFurniture.js';
import { getFloorSpots, pickSpawnSpot } from '../../../../../../shared/game/igloo/iglooFloor.js';
import { addIglooImage, showIglooLayers } from '../../../../../../shared/game/igloo/iglooLayers.js';
import { keepPufflesInIgloo } from '../../../../puffles/puffleRoomHelper.js';
import { sendMovementPacket } from '../../../../../network/packets/penguin/movementPacket.js';
import { createCollisionMap, playMusic, updateMusic } from '../roomSceneHelper.js';
import { TrackMusic } from '../../../../../../shared/game/music/trackPlayer.js';
import { readMix } from '../../../games/mixmaster/mixPacks.js';
import { getAreasKey, getBlockKey, getIglooKey, getMusicKey, queueIglooAssets } from './iglooAssets.js';
import { setupIglooDoor, setupIglooExit } from './iglooDoor.js';
import { setupFurnitureEditing } from './iglooFurnitureEdit.js';
import { showIglooFlooring } from './iglooFlooring.js';

const IGLOO_LAYERS = ["background", "foreground", "door", "trigger"];

export const DEFAULT_IGLOO = { type: 1, music: 0, furniture: [], flooring: 0 };

export function createIglooLayers(scene) {
    const key = getIglooKey(scene.igloo.type);
    scene.iglooLayers = {};
    for(const name of IGLOO_LAYERS) {
        scene.iglooLayers[name] = addIglooImage(scene, key, name);
    }

    scene.iglooLayers.trigger.alpha = 0.001;
    setupIglooDoor(scene);
    showIglooType(scene);
    showIglooFlooring(scene);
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

    if(previous.type !== igloo.type || previous.flooring !== igloo.flooring) {
        showIglooFlooring(scene);
    }

    if(previous.music !== igloo.music) {
        showIglooMusic(scene);
    }

    if(!scene.furnitureEditing && !isSameLayout(getLayout(scene), igloo.furniture)) {
        showFurniture(scene, igloo.furniture);
    }
}

function showIglooType(scene) {
    const { type } = scene.igloo;
    showIglooLayers(scene.iglooLayers, getIglooKey(type));
    setupIglooExit(scene);

    scene.collisionMap = createCollisionMap(scene, 760, 480, getBlockKey(type));
    scene.iglooAreasKey = getAreasKey(type);
    scene.floorSpots = getFloorSpots(scene, scene.iglooAreasKey);
    keepPufflesInIgloo(scene);
}

function showIglooMusic(scene) {
    if(scene.music) {
        scene.music.destroy();
        scene.music = null;
    }

    if(scene.igloo.music > 0) {
        playMusic(scene, getMusicKey(scene.igloo.music));
    }

    if(scene.igloo.music < 0) {
        scene.music = new TrackMusic(scene, -scene.igloo.music, readMix);
        updateMusic(scene);
    }
}

function respawnClient(scene) {
    const client = scene.client;
    if(client?.getPenguinContainer() == null) {
        return;
    }

    const spot = pickSpawnSpot(scene);
    scene.movementManager.cancelMovement(client);
    client.setX(spot.x);
    client.setY(spot.y);
    sendMovementPacket(spot.x, spot.y, client.pose);
}
