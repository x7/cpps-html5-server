import { showIglooPanel } from "../../../../../shared/game/igloo/iglooEditorHelper";
import { loadThen } from "../../../../../shared/game/igloo/iglooFurniture";
import { sendActivateIglooLayoutPacket, sendAddIglooLayoutPacket, sendGetIglooLayoutsPacket, sendLockIglooLayoutPacket, sendRemoveIglooLayoutPacket } from "../../../../network/packets/world/iglooPacket";
import { createIglooPreview, queueIglooAssets } from "../../world/rooms/igloo/iglooRoomHelper";
import { openEditor } from "./iglooEditorHelper";

const MAX_SLOTS = 3;
const SLIDER_OPEN_X = 68;
const PREVIEW_SCALE = 0.4;
const PREVIEW = { x: 179, y: 123, width: 598, height: 400 };
const CARDS = { x: 100, y: 590, width: 330 };
const THUMB_SCALE = 0.2;
const THUMB = { x: 8, y: 8, width: 301, height: 191 };
const CARD_CENTER = 158.5;
const CARD_TEXT = { fontFamily: "cpBurbankSmallBold", fontSize: "24px", color: "#1f5380", align: "center" };
const DELETE_TEXT = { ...CARD_TEXT, color: "#ffffff", wordWrap: { width: 280 } };
const ACTIVATE = { x: 970, y: 300 };

export function createIglooViewer(scene, parts) {
    const viewer = scene.iglooViewer;
    const pane = scene.add.image(179, 123, "iglooeditor16", "iglooeditor16/previewPane");
    pane.setOrigin(0, 0);
    viewer.addAt(pane, viewer.getIndex(parts.previewArt) + 1);

    const cards = scene.add.container(0, 0);
    viewer.add(cards);

    const activate = createTextButton(scene, ACTIVATE.x, ACTIVATE.y, "Activate", () => {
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
    scene.layouts.forEach((layout, idx) => {
        cards.add(createLayoutCard(scene, layout, CARDS.x + CARDS.width * idx));
    });

    if(scene.layouts.length < MAX_SLOTS) {
        cards.add(createAddCard(scene, CARDS.x + CARDS.width * scene.layouts.length));
    }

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

    const preview = createIglooPreview(scene, layout, PREVIEW_SCALE, PREVIEW);
    scene.iglooViewer.addAt(preview, scene.iglooViewer.getIndex(scene.viewer.pane) + 1);
    scene.viewer.preview = preview;

    showIglooPanel(details, layout.active);
    showIglooPanel(activate, !layout.active);
    likes.setText(String(layout.likes));
    showLock(scene, layout);
}

function createLayoutCard(scene, layout, x) {
    const card = createCardBase(scene, x);
    card.layoutId = layout.id;

    const thumb = createIglooPreview(scene, layout, THUMB_SCALE, { ...THUMB, x: x + THUMB.x, y: CARDS.y + THUMB.y });
    thumb.setPosition(thumb.x - x, thumb.y - CARDS.y);
    card.addAt(thumb, 1);

    const label = scene.add.text(CARD_CENTER, 228, layout.active ? "Current Igloo" : `Igloo ${layout.slot}`, CARD_TEXT);
    label.setOrigin(0.5, 0.5);
    card.add(label);

    card.background.on("pointerup", () => {
        scene.selectedLayout = layout.id;
        showSelectedLayout(scene);
    });

    if(!layout.active) {
        addDeleteButton(scene, card, layout, [thumb, label]);
    }

    return card;
}

function createAddCard(scene, x) {
    const card = createCardBase(scene, x);
    const add = scene.add.image(121, 95, "iglooeditor16", "iglooeditor16/layoutAddButton");
    add.setOrigin(0, 0);

    const label = scene.add.text(CARD_CENTER, 228, "Add Igloo", CARD_TEXT);
    label.setOrigin(0.5, 0.5);
    card.add([add, label]);

    card.background.on("pointerup", () => {
        card.background.disableInteractive();
        sendAddIglooLayoutPacket();
    });

    return card;
}

function createCardBase(scene, x) {
    const background = scene.add.image(0, 0, "iglooeditor16", "iglooeditor16/layoutCardUnselected");
    background.setOrigin(0, 0);
    background.setInteractive({ useHandCursor: true });

    const frame = scene.add.image(THUMB.x, THUMB.y, "iglooeditor16", "iglooeditor16/layoutRendererBackground");
    frame.setOrigin(0, 0);

    const card = scene.add.container(x, CARDS.y, [background, frame]);
    card.background = background;
    card.rendererFrame = frame;

    return card;
}

function addDeleteButton(scene, card, layout, content) {
    const message = scene.add.text(CARD_CENTER, 80, "Delete this igloo?", DELETE_TEXT);
    message.setOrigin(0.5, 0.5);

    const confirm = createTextButton(scene, 68.5, 140, "Delete", () => {
        sendRemoveIglooLayoutPacket(layout.id);
    });

    const prompt = scene.add.container(0, 0, [message, confirm]);
    prompt.visible = false;

    const remove = scene.add.image(275, 12, "iglooeditor16", "iglooeditor16/removeIglooButton");
    remove.setOrigin(0, 0);
    remove.setInteractive({ useHandCursor: true });
    remove.on("pointerover", () => remove.setFrame("iglooeditor16/removeIglooButtonOver"));
    remove.on("pointerout", () => remove.setFrame("iglooeditor16/removeIglooButton"));
    remove.on("pointerup", () => {
        const deleting = !prompt.visible;
        showIglooPanel(prompt, deleting);
        for(const part of [...content, card.rendererFrame]) {
            part.visible = !deleting;
        }

        card.deleting = deleting;
        setCardSelected(card, card.layoutId === scene.selectedLayout);
    });

    showIglooPanel(prompt, false);
    card.add([prompt, remove]);
}

function setCardSelected(card, selected) {
    if(card.deleting) {
        card.background.setFrame("iglooeditor16/layoutCardDelete");
        return;
    }

    card.background.setFrame(selected ? "iglooeditor16/layoutCardSelected" : "iglooeditor16/layoutCardUnselected");
}

function createTextButton(scene, x, y, text, onClick) {
    const button = scene.add.image(0, 0, "iglooeditor16", "iglooeditor16/layoutConfirmButton");
    button.setOrigin(0, 0);
    button.setInteractive({ useHandCursor: true });
    button.on("pointerover", () => button.setFrame("iglooeditor16/layoutConfirmButtonOver"));
    button.on("pointerout", () => button.setFrame("iglooeditor16/layoutConfirmButton"));
    button.on("pointerup", onClick);

    const label = scene.add.text(button.width / 2, button.height / 2, text, CARD_TEXT);
    label.setOrigin(0.5, 0.5);

    return scene.add.container(x, y, [button, label]);
}

function showLock(scene, layout) {
    scene.iglooSlider.x = layout.locked ? 0 : SLIDER_OPEN_X;
}

function clearPreview(scene) {
    scene.viewer.preview?.destroy();
    scene.viewer.preview = null;
}

function getSelectedLayout(scene) {
    return scene.layouts.find((layout) => layout.id === scene.selectedLayout) ?? null;
}
