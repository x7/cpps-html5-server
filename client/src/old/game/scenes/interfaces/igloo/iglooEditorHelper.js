import { closeIglooEditor, openIglooEditor, showIglooPanel } from '../../../../../shared/game/igloo/iglooEditorHelper.js';
import { closePrompt, showPrompt } from '../../prompt/promptHelper.js';
import { sendGetFurnitureListPacket, sendUpdateIglooFurniturePacket, sendUpdateIglooPacket } from '../../../../network/packets/world/iglooPacket.js';
import { getLayout, loadThen, queueFurnitureAssets } from '../../../../../shared/game/igloo/iglooFurniture.js';
import { placeFurniture, setFurnitureEditing } from '../../world/rooms/igloo/iglooFurnitureEdit.js';
import { SCENE_INTERFACE, SCENE_INTERFACE_GRIDVIEW, SCENE_ROOM_IGLOO } from '../../sceneNames.js';
import { setPufflesEditing } from '../../../puffles/puffleRoomHelper.js';

const FURNITURE_SORTS = { room: 1, wall: 2, floor: 3, puffle: 4 };
const FURNITURE_ICONS = { key: "furniture_icons_large", path: "assets/furniture/icons_large" };
const IGLOO_ICONS = { key: "igloo_icons", path: "assets/igloo/icons" };
const IGLOO_GRID = { perPage: 6, showCount: false, padding: 1.25 };

const DEFAULT_IGLOO = 1;
const ACTIVATE_WARN = "Are you sure you want to change your igloo? Your flooring will be lost. Igloo items will be saved in your inventory.";

export function startIglooEdit(scene) {
    openIglooEditor(scene, SCENE_INTERFACE);
    setRoomEditing(scene, true);
}

export function stopIglooEdit(scene, save = true) {
    showIglooPanel(scene.iglooSelector, false);
    closeIglooEditor(scene, SCENE_INTERFACE);
    const room = setRoomEditing(scene, false);
    const changed = room.furnitureChanged;
    room.furnitureChanged = false;
    if(!save || !changed) {
        return;
    }

    sendUpdateIglooFurniturePacket(getLayout(room));
}

export function toggleFurnitureSelector(scene) {
    const shown = !scene.iglooSelector.visible;
    showIglooPanel(scene.iglooSelector, shown);
    if(!shown) {
        return;
    }

    scene.furnitureList = null;
    scene.iglooList = null;
    for(const button of Object.values(scene.furnitureButtons)) {
        setFurnitureButton(button, false);
    }

    sendGetFurnitureListPacket();
}

export function setFurnitureList(scene, furniture, igloos) {
    scene.furnitureList = [...furniture].sort(compareFurniture);
    scene.iglooList = [...new Set([DEFAULT_IGLOO, ...igloos])].sort((first, second) => first - second);
    if(!scene.iglooSelector.visible) {
        return;
    }

    setFurnitureButton(scene.furnitureButtons.all, true);
    setFurnitureButton(scene.furnitureButtons.igloo, true);
    for(const [name, sort] of Object.entries(FURNITURE_SORTS)) {
        setFurnitureButton(scene.furnitureButtons[name], getFurnitureBySort(scene.furnitureList, sort).length > 0);
    }
}

export function openFurnitureGrid(scene, name) {
    if(scene.furnitureList == null) {
        return;
    }

    const furniture = name === "all" ? scene.furnitureList : getFurnitureBySort(scene.furnitureList, FURNITURE_SORTS[name]);
    const room = getIglooRoom(scene);
    const items = [];
    for(const item of furniture) {
        const placed = room.furniture.filter((other) => other.data.id === item.id).length;
        items.push({ id: item.id, count: Math.max(0, item.quantity - placed) });
    }

    const onSelect = (itemId) => {
        addFurnitureById(scene, itemId);
    };

    scene.sceneManager.launch(SCENE_INTERFACE_GRIDVIEW, { items, icons: FURNITURE_ICONS, onSelect, options: { showCount: true } });
}

export function openIglooGrid(scene) {
    if(scene.iglooList == null) {
        return;
    }

    const current = getIglooRoom(scene).igloo.type;
    const items = scene.iglooList.map((id) => ({ id, count: 1, disabled: id === current }));
    const onSelect = (iglooId) => {
        promptActivateIgloo(scene, iglooId);
    };

    scene.sceneManager.launch(SCENE_INTERFACE_GRIDVIEW, { items, icons: IGLOO_ICONS, onSelect, options: IGLOO_GRID });
}

function promptActivateIgloo(scene, iglooId) {
    showPrompt("question", ACTIVATE_WARN, null, () => {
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
    room.setEditing(editing);
    setFurnitureEditing(room, editing);
    setPufflesEditing(room, editing);

    return room;
}

function getIglooRoom(scene) {
    return scene.sceneManager.get(SCENE_ROOM_IGLOO);
}

function getFurnitureBySort(furniture, sort) {
    const items = [];
    for(const item of furniture) {
        if(item.sort === sort) {
            items.push(item);
        }
    }

    return items;
}

function compareFurniture(first, second) {
    if(first.placement !== second.placement) {
        return first.placement - second.placement;
    }

    const firstId = String(first.id);
    const secondId = String(second.id);
    if(firstId === secondId) {
        return 0;
    }

    return firstId < secondId ? 1 : -1;
}

function setFurnitureButton(button, enabled) {
    button.input.enabled = enabled;
    if(enabled) {
        return;
    }

    button.setFrame(button.frame.name.replace(/(Over|Down)$/, ""));
}
