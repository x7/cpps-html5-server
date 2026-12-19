import { closeIglooEditor as closeEditorPanels, openIglooEditor as openEditorPanels } from "../../../../../shared/game/igloo/iglooEditorHelper";
import { getLayout } from "../../../../../shared/game/igloo/iglooFurniture";
import { sendGetFurnitureListPacket, sendUpdateIglooLayoutPacket } from "../../../../network/packets/world/iglooPacket";
import { setIglooEditing, showIglooFurniture, updateIgloo } from "../../world/rooms/igloo/iglooRoomHelper";
import { SCENE_CATALOG_FURNITURE, SCENE_CATALOG_IGLOO, SCENE_GAME_PROMPT, SCENE_INTERFACE } from "../../sceneNames";
import { getEditRoom } from "./iglooEditorRoom";
import { cancelIglooDrag } from "./iglooDrag";
import { INVENTORY_TABS, refreshIglooInventory, updateInventoryMask } from "./iglooInventory";

const TOP_BAR_HIDDEN_Y = -186;
const TOP_BAR_TWEEN = 300;
const ITEM_FIELDS = { igloo: "building", location: "location", flooring: "flooring" };
const ADD_IGLOO_PROMPT = "Are you sure you want to add an igloo? Your flooring and igloo furniture will be saved in your inventory.";

export function openEditor(scene) {
    const room = getEditRoom(scene);
    scene.editIgloo = { ...room.igloo };
    scene.editStart = getEditKey(scene.editIgloo, getLayout(room));
    scene.inventory = null;

    openEditorPanels(scene, SCENE_INTERFACE);
    setIglooEditing(room, true);
    setTopBarHidden(scene, false, false);
    refreshIglooInventory(scene);
    sendGetFurnitureListPacket();
}

export function closeEditor(scene) {
    cancelIglooDrag(scene);
    const room = getEditRoom(scene);
    if(getEditKey(scene.editIgloo, getLayout(room)) !== scene.editStart) {
        saveIglooLayout(scene);
    }

    setIglooEditing(room, false);
    closeEditorPanels(scene, SCENE_INTERFACE);
}

export function saveIglooLayout(scene) {
    const room = getEditRoom(scene);
    const furniture = getLayout(room);
    room.igloo = { ...room.igloo, furniture };
    scene.editStart = getEditKey(scene.editIgloo, furniture);

    sendUpdateIglooLayoutPacket({ ...scene.editIgloo, furniture });
}

export function changeIgloo(scene, changes) {
    scene.editIgloo = { ...scene.editIgloo, ...changes };
    updateIgloo(getEditRoom(scene), scene.editIgloo);
    refreshIglooInventory(scene);
}

export function applyIglooItem(scene, entry) {
    const field = ITEM_FIELDS[entry.type];
    if(entry.type !== "igloo") {
        changeIgloo(scene, { [field]: entry.id });
        return;
    }

    if(!hasFurnitureOrFloor(scene)) {
        changeIgloo(scene, { building: entry.id });
        return;
    }

    scene.sceneManager.launch(SCENE_GAME_PROMPT, {
        message: ADD_IGLOO_PROMPT,
        onConfirm: () => {
            showIglooFurniture(getEditRoom(scene), []);
            changeIgloo(scene, { building: entry.id, flooring: 0 });
        }
    });
}

function hasFurnitureOrFloor(scene) {
    return getEditRoom(scene).furniture.length > 0 || scene.editIgloo.flooring > 0;
}

export function toggleTopBar(scene) {
    cancelIglooDrag(scene);
    setTopBarHidden(scene, !scene.topBarHidden, true);
}

export function openBuyMore(scene) {
    const buyMore = INVENTORY_TABS[scene.inventoryTab].buyMore;
    const catalog = buyMore?.igloo ? SCENE_CATALOG_IGLOO : SCENE_CATALOG_FURNITURE;

    scene.sceneManager.launch(catalog);
}

function setTopBarHidden(scene, hidden, animate) {
    const topBar = scene.iglooTopBar;
    const y = hidden ? TOP_BAR_HIDDEN_Y : 0;
    scene.topBarHidden = hidden;
    scene.iglooHideArrow.setFlipY(hidden);
    scene.tweens.killTweensOf(topBar);

    if(!animate) {
        topBar.y = y;
        updateInventoryMask(scene);

        return;
    }

    scene.tweens.add({
        targets: topBar,
        y,
        duration: TOP_BAR_TWEEN,
        ease: "Quad.easeOut",
        onUpdate: () => updateInventoryMask(scene)
    });
}

function getEditKey(igloo, furniture) {
    const { building, location, flooring, music } = igloo;

    return JSON.stringify([building, location, flooring, music, furniture]);
}
