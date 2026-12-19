import Phaser from "phaser";
import { closeIglooEditor, openIglooEditor, showIglooPanel } from '../../../../../shared/game/igloo/iglooEditorHelper.js';
import { closePrompt, showPrompt } from '../../prompt/promptHelper.js';
import { sendGetFurnitureListPacket, sendUpdateIglooFurniturePacket, sendUpdateIglooPacket } from '../../../../network/packets/world/iglooPacket.js';
import { getLayout, loadThen, queueFurnitureAssets } from '../../../../../shared/game/igloo/iglooFurniture.js';
import { placeFurniture, setFurnitureEditing } from '../../world/rooms/igloo/iglooFurnitureEdit.js';
import { SCENE_INTERFACE, SCENE_INTERFACE_GRIDVIEW, SCENE_ROOM_IGLOO } from '../../sceneNames.js';
import { setPufflesEditing } from '../../../puffles/puffleRoomHelper.js';
import { setEditing } from "../../world/rooms/roomSceneHelper.js";
import { isMember } from '../../../../../shared/game/membership/membership.js';

const FURNITURE_SORTS = {
    room: 1,
    wall: 2,
    floor: 3,
    puffle: 4
};

const FURNITURE_ICONS = { key: "furniture_icons_large", path: "assets/furniture/icons_large" };
const IGLOO_ICONS = { key: "igloo_icons", path: "assets/igloo/icons" };
const IGLOO_GRID = { perPage: 6, showCount: false, padding: 1.25 };

const SELECTOR_HOLE = [1521.9, 408, 1365.9, 186, 1131.9, 186, 1132, 888, 1370, 888, 1365.9, 556, 1521.9, 536];

const DEFAULT_IGLOO = 1;
const CHANGE_IGLOO_WARNING = "Are you sure you want to change your igloo? Your flooring will be lost. Igloo items will be saved in your inventory.";

export function startIglooEdit(scene) {
    openIglooEditor(scene, SCENE_INTERFACE);
    setRoomEditing(scene, true);
}

export function stopIglooEdit(scene, save = true) {
    hideFurnitureSelector(scene);
    scene.boxIcon.visible = false;
    closeIglooEditor(scene, SCENE_INTERFACE);
    const room = setRoomEditing(scene, false);
    const changed = room.furnitureChanged;
    room.furnitureChanged = false;
    if(!save || !changed || !isMember()) {
        return;
    }

    sendUpdateIglooFurniturePacket(getLayout(room));
}

export function toggleFurnitureSelector(scene) {
    if(scene.iglooSelector.visible) {
        hideFurnitureSelector(scene);
        return;
    }

    showIglooPanel(scene.iglooSelector, true);
    setFurnitureBoxOpen(scene, true);
    scene.furnitureList = null;
    scene.iglooList = null;
    for(const button of Object.values(scene.furnitureButtons)) {
        setFurnitureButton(button, false);
    }

    sendGetFurnitureListPacket();
}

export function setupSelectorHitArea(zone) {
    const hole = new Phaser.Geom.Polygon(SELECTOR_HOLE);
    zone.setInteractive({
        hitArea: new Phaser.Geom.Rectangle(0, 0, zone.width, zone.height),
        hitAreaCallback: (area, x, y) => Phaser.Geom.Rectangle.Contains(area, x, y) && !Phaser.Geom.Polygon.Contains(hole, x, y)
    });
}

export function hideFurnitureSelector(scene) {
    showIglooPanel(scene.iglooSelector, false);
    setFurnitureBoxOpen(scene, false);
}

export function setFurnitureBoxOpen(scene, open) {
    const frame = open ? "iglooeditor/editorFurnitureListBtnOver" : "iglooeditor/editorFurnitureListBtn";
    scene.furnitureListButton.setFrame(frame);
}

export function showBoxIcon(scene, x, y, shown) {
    scene.boxIcon.visible = shown;
    scene.boxIcon.setPosition(x, y);
    if(shown) {
        setFurnitureBoxOpen(scene, true);
    }
}

export function setFurnitureList(scene, furniture, igloos) {
    scene.furnitureList = [...furniture].sort(compareFurniture);
    scene.iglooList = [...new Set([DEFAULT_IGLOO, ...igloos])].sort((first, second) => first - second);
    if(!scene.iglooSelector.visible) {
        return;
    }

    setFurnitureButton(scene.furnitureButtons.all, true);
    setFurnitureButton(scene.furnitureButtons.igloo, true);
    for(const name of Object.keys(FURNITURE_SORTS)) {
        const hasFurniture = getFurnitureBySort(scene.furnitureList, name).length > 0;
        setFurnitureButton(scene.furnitureButtons[name], hasFurniture);
    }
}

export function openFurnitureGrid(scene, name) {
    if(scene.furnitureList == null) {
        return;
    }

    const placedFurniture = getIglooRoom(scene).furniture;
    const furniture = name === "all" ? scene.furnitureList : getFurnitureBySort(scene.furnitureList, name);
    const items = furniture.map((item) => {
        const placedCount = placedFurniture.filter((placed) => placed.data.id === item.id).length;

        return { id: item.id, count: Math.max(0, item.quantity - placedCount) };
    });

    scene.sceneManager.launch(SCENE_INTERFACE_GRIDVIEW, {
        items,
        icons: FURNITURE_ICONS,
        options: { showCount: true },
        onSelect: (itemId) => addFurnitureById(scene, itemId)
    });
}

export function openIglooGrid(scene) {
    if(scene.iglooList == null) {
        return;
    }

    const current = getIglooRoom(scene).igloo.type;
    const items = scene.iglooList.map((id) => ({ id, count: 1, disabled: id === current }));

    scene.sceneManager.launch(SCENE_INTERFACE_GRIDVIEW, {
        items,
        icons: IGLOO_ICONS,
        options: IGLOO_GRID,
        onSelect: (iglooId) => askToChangeIgloo(scene, iglooId)
    });
}

function askToChangeIgloo(scene, iglooId) {
    showPrompt("question", CHANGE_IGLOO_WARNING, null, () => {
        closePrompt();
        sendUpdateIglooPacket(iglooId);
        stopIglooEdit(scene, false);
    });
}

function addFurnitureById(scene, itemId) {
    const item = scene.furnitureList.find((other) => other.id === itemId);
    const room = getIglooRoom(scene);
    queueFurnitureAssets(room, [item]);
    loadThen(room, () => {
        placeFurniture(room, itemId, item.placement);
    });
}

function setRoomEditing(scene, editing) {
    const room = getIglooRoom(scene);
    setEditing(room, editing);
    setFurnitureEditing(room, editing);
    setPufflesEditing(room, editing);

    return room;
}

function getIglooRoom(scene) {
    return scene.sceneManager.get(SCENE_ROOM_IGLOO);
}

function getFurnitureBySort(furniture, name) {
    return furniture.filter((item) => item.sort === FURNITURE_SORTS[name]);
}

function compareFurniture(first, second) {
    if(first.placement !== second.placement) {
        return first.placement - second.placement;
    }

    return String(second.id).localeCompare(String(first.id));
}

function setFurnitureButton(button, enabled) {
    button.input.enabled = enabled;
    if(enabled) {
        return;
    }

    button.setFrame(button.frame.name.replace(/(Over|Down)$/, ""));
}
