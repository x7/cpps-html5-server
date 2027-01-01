import { PLACEMENT, getLayout, isSameLayout, loadThen, showFurniture } from "../../../../../../shared/game/igloo/iglooFurniture.js";
import { getFloorSpots, respawnPlayer } from "../../../../../../shared/game/igloo/iglooFloor.js";
import { sendMovementPacket } from "../../../../../network/packets/penguin/movementPacket.js";
import { addIglooImage, showIglooLayers } from "../../../../../../shared/game/igloo/iglooLayers.js";
import { roomManager } from "../../../../rooms/roomManager.js";
import { TrackMusic } from "../../../../../../shared/game/music/trackPlayer.js";
import { readStudioSong } from "../../../games/soundstudio/studioSongs.js";
import { createCollisionMap } from "../roomSceneHelper.js";
import { getAreasKey, getBlockKey, getBuildingKey, getLocationKey, getMusicKey, queueIglooAssets } from "./iglooAssets.js";
import { setupIglooCannons } from "./iglooCannons.js";
import { setupIglooDoor } from "./iglooDoor.js";
import { getFloorTexture, startFloorLights } from "./iglooFlooring.js";

const LAYERS_BEHIND_PENGUINS = ["location", "base", "flooring", "background", "door", "trigger"];
const IN_FRONT_OF_PENGUINS = 999999;

export const BUILDING_LAYERS = ["base", "background", "door", "trigger", "foreground"];
export const DAYTIME_FRAME = "1";

export const DEFAULT_IGLOO = {
    id: 0,
    building: 1,
    location: 1,
    flooring: 0,
    music: 0,
    furniture: [],
    locked: true,
    likes: 0
};

export function createIglooRoom(scene) {
    const { building, location, furniture } = scene.igloo;
    scene.iglooLocation = addIglooImage(scene, getLocationKey(location), DAYTIME_FRAME);
    scene.iglooLocation.setDepth(getLayerDepth("location"));

    scene.iglooFloor = addIglooImage(scene, "__MISSING");
    scene.iglooFloor.setDepth(getLayerDepth("flooring"));

    scene.iglooLayers = {};
    for(const name of BUILDING_LAYERS) {
        scene.iglooLayers[name] = addIglooImage(scene, getBuildingKey(building), name);
        scene.iglooLayers[name].setDepth(getLayerDepth(name));
    }

    scene.iglooLayers.trigger.alpha = 0.001;
    setupIglooDoor(scene);
    setupIglooCannons(scene);
    showIglooBuilding(scene);
    showIglooMusic(scene);
    showIglooFurniture(scene, furniture);
}

export function getLayerDepth(name) {
    if(name === "foreground") {
        return IN_FRONT_OF_PENGUINS;
    }

    return LAYERS_BEHIND_PENGUINS.indexOf(name) - LAYERS_BEHIND_PENGUINS.length;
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
    if(["building", "location", "flooring"].some((part) => previous[part] !== igloo[part])) {
        showIglooBuilding(scene);
        leaveWall(scene);
    }

    if(previous.music !== igloo.music) {
        showIglooMusic(scene);
    }

    if(!scene.editing && !isSameLayout(getLayout(scene), igloo.furniture)) {
        showIglooFurniture(scene, igloo.furniture);
    }
}

// the new building can have a wall right where they stand
function leaveWall(scene) {
    const { client, collisionMap } = scene;
    if(client?.getPenguinContainer() == null || collisionMap.isWalkable(client.getX(), client.getY())) {
        return;
    }

    respawnPlayer(scene, client, sendMovementPacket);
}

function showIglooBuilding(scene) {
    const { building, location } = scene.igloo;
    scene.doorHovered = false;
    showIglooLayers(scene.iglooLayers, getBuildingKey(building));
    scene.iglooLocation.setTexture(getLocationKey(location), DAYTIME_FRAME);
    scene.collisionMap = createCollisionMap(scene, 760, 480, getBlockKey(building));
    scene.floorSpots = getFloorSpots(scene, getIglooAreasKey(scene));

    const floorTexture = startFloorLights(scene, scene.igloo) ?? getFloorTexture(scene, scene.igloo);
    scene.iglooFloor.visible = floorTexture != null;
    if(floorTexture != null) {
        scene.iglooFloor.setTexture(floorTexture);
    }
}

function showIglooMusic(scene) {
    if(scene.iglooMusic != null) {
        scene.audioManager.stop(scene.iglooMusic);
        scene.iglooMusic = null;
    }

    if(scene.igloo.music > 0) {
        scene.iglooMusic = getMusicKey(scene.igloo.music);
        scene.audioManager.play(scene.iglooMusic);
        scene.audioManager.setLoop(scene.iglooMusic, true);
    }

    if(scene.igloo.music < 0) {
        scene.iglooMusic = "igloo_music_track";
        scene.audioManager.start(scene.iglooMusic, new TrackMusic(scene, -scene.igloo.music, readStudioSong));
    }
}

export function showIglooFurniture(scene, furniture) {
    showFurniture(scene, furniture.map((item) => ({ ...item, placement: getRoomPlacement(item.placement) })));
}

export function getRoomPlacement(placement) {
    return placement === PLACEMENT.floor ? PLACEMENT.room : placement;
}

export function setIglooEditing(scene, editing) {
    scene.editing = editing;
    roomManager.getRoom()?.setPlayersVisible(!editing);
}

export function getIglooAreasKey(scene) {
    return getAreasKey(scene.igloo.building);
}
