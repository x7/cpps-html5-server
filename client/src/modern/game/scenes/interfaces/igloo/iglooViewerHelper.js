import { showIglooPanel } from "../../../../../shared/game/igloo/iglooEditorHelper";
import { loadThen } from "../../../../../shared/game/igloo/iglooFurniture";
import { sendActivateIglooLayoutPacket, sendGetIglooLayoutsPacket, sendLockIglooLayoutPacket } from "../../../../network/packets/world/iglooPacket";
import { createIglooPreview } from "../../world/rooms/igloo/iglooPreview.js";
import { queueIglooAssets } from "../../world/rooms/igloo/iglooAssets.js";
import { openEditor } from "./iglooEditorHelper";
import { createAddCard, createLayoutCard, createTextButton, setCardSelected } from "./iglooLayoutCards.js";
import { checkMember } from "../../../../../shared/game/membership/membership.js";

const MAX_IGLOOS = 3;
const PREVIEW_SCALE = 0.4;
const FIRST_CARD_X = 100;
const CARD_SPACING = 330;
const UNLOCKED_SLIDER_X = 68;

export function createIglooViewer(scene, parts) {
    const viewer = scene.iglooViewer;
    const pane = scene.add.image(179, 123, "iglooeditor16", "iglooeditor16/previewPane");
    pane.setOrigin(0, 0);
    viewer.addAt(pane, viewer.getIndex(parts.previewArt) + 1);

    const cards = scene.add.container(0, 0);
    viewer.add(cards);

    const activate = createTextButton(scene, 970, 300, "Activate", () => {
        sendActivateIglooLayoutPacket(scene.selectedLayout);
    });
    viewer.add(activate);

    scene.viewer = { pane, cards, activate, details: parts.details, totalLikes: parts.totalLikes, likes: parts.likes, preview: null };
    scene.layouts = [];
    scene.selectedLayout = null;
}

export function openIglooViewer(scene) {
    scene.layouts = [];
    scene.selectedLayout = null;
    showIglooPanel(scene.iglooViewer, true);
    scene.viewer.cards.removeAll(true);
    clearPreview(scene);
    scene.viewer.details.visible = false;
    scene.viewer.activate.visible = false;
    sendGetIglooLayoutsPacket();
}

export function closeIglooViewer(scene) {
    showIglooPanel(scene.iglooViewer, false);
    clearPreview(scene);
}

export function editSelectedLayout(scene) {
    closeIglooViewer(scene);
    openEditor(scene);
}

export function toggleSelectedLock(scene) {
    const layout = getSelectedLayout(scene);
    if(layout == null) {
        return;
    }

    if(layout.locked && !checkMember(scene, "igloo_unlock")) {
        return;
    }

    layout.locked = !layout.locked;
    showLock(scene, layout);
    sendLockIglooLayoutPacket(layout.id, layout.locked);
}

export function setIglooLayouts(scene, layouts) {
    if(!scene.iglooViewer.visible) {
        return;
    }

    const previous = scene.layouts.map((layout) => layout.id);
    scene.layouts = layouts;
    const added = layouts.find((layout) => previous.length > 0 && !previous.includes(layout.id));
    const kept = layouts.find((layout) => layout.id === scene.selectedLayout);
    const active = layouts.find((layout) => layout.active) ?? layouts[0];
    scene.selectedLayout = (added ?? kept ?? active)?.id ?? null;

    const total = layouts.reduce((sum, layout) => sum + layout.likes, 0);
    scene.viewer.totalLikes.setText(String(total));

    for(const layout of layouts) {
        queueIglooAssets(scene, { ...layout, music: 0 });
    }

    loadThen(scene, () => {
        showLayouts(scene);
    });
}

function showLayouts(scene) {
    if(!scene.iglooViewer.visible) {
        return;
    }

    const cards = scene.viewer.cards;
    cards.removeAll(true);
    scene.layouts.forEach((layout, index) => {
        cards.add(createLayoutCard(scene, layout, getCardX(index), () => selectLayout(scene, layout)));
    });

    if(scene.layouts.length < MAX_IGLOOS) {
        cards.add(createAddCard(scene, getCardX(scene.layouts.length)));
    }

    showSelectedLayout(scene);
}

function getCardX(index) {
    return FIRST_CARD_X + index * CARD_SPACING;
}

function selectLayout(scene, layout) {
    if(!layout.active && !checkMember(scene, "igloo_access_storage")) {
        return;
    }

    scene.selectedLayout = layout.id;
    showSelectedLayout(scene);
}

function showSelectedLayout(scene) {
    const layout = getSelectedLayout(scene);
    const { details, activate, likes } = scene.viewer;
    clearPreview(scene);
    for(const card of scene.viewer.cards.list) {
        setCardSelected(card, card.layoutId != null && card.layoutId === scene.selectedLayout);
    }

    if(layout == null) {
        return;
    }

    const preview = createIglooPreview(scene, layout, PREVIEW_SCALE, scene.viewer.pane);
    scene.iglooViewer.addAt(preview, scene.iglooViewer.getIndex(scene.viewer.pane) + 1);
    scene.viewer.preview = preview;

    showIglooPanel(details, layout.active);
    showIglooPanel(activate, !layout.active);
    likes.setText(String(layout.likes));
    showLock(scene, layout);
}

function showLock(scene, layout) {
    scene.iglooSlider.x = layout.locked ? 0 : UNLOCKED_SLIDER_X;
}

function clearPreview(scene) {
    scene.viewer.preview?.destroy();
    scene.viewer.preview = null;
}

function getSelectedLayout(scene) {
    return scene.layouts.find((layout) => layout.id === scene.selectedLayout) ?? null;
}
