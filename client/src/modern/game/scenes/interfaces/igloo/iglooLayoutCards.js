import { showIglooPanel } from "../../../../../shared/game/igloo/iglooEditorHelper";
import { sendAddIglooLayoutPacket, sendRemoveIglooLayoutPacket } from "../../../../network/packets/world/iglooPacket";
import { createIglooPreview } from "../../world/rooms/igloo/iglooPreview.js";
import { checkMember } from "../../../../../shared/game/membership/membership.js";

const CARD_Y = 590;
const CARD_CENTER_X = 158;
const LABEL_Y = 228;
const THUMBNAIL_SCALE = 0.2;

const CARD_TEXT = { fontFamily: "cpBurbankSmallBold", fontSize: "24px", color: "#1f5380", align: "center" };
const DELETE_TEXT = { ...CARD_TEXT, color: "#ffffff", wordWrap: { width: 280 } };

export function createLayoutCard(scene, layout, x, onSelect) {
    const card = createCard(scene, x);
    card.layoutId = layout.id;
    card.background.on("pointerup", onSelect);

    const thumbnail = createThumbnail(scene, card, layout);
    card.addAt(thumbnail, card.getIndex(card.thumbnailFrame));

    const label = addCardText(scene, card, LABEL_Y, layout.active ? "Current Igloo" : `Igloo ${layout.slot}`, CARD_TEXT);
    if(!layout.active) {
        addDeleteButton(scene, card, [thumbnail, card.thumbnailFrame, label]);
    }

    return card;
}

export function createAddCard(scene, x) {
    const card = createCard(scene, x);
    card.add(addImage(scene, 121, 95, "layoutAddButton"));
    addCardText(scene, card, LABEL_Y, "Add Igloo", CARD_TEXT);

    card.background.on("pointerup", () => {
        if(!checkMember(scene, "add_igloo")) {
            return;
        }

        card.background.disableInteractive();
        sendAddIglooLayoutPacket();
    });

    return card;
}

export function setCardSelected(card, selected) {
    if(card.deleting) {
        card.background.setFrame("iglooeditor16/layoutCardDelete");
        return;
    }

    card.background.setFrame(selected ? "iglooeditor16/layoutCardSelected" : "iglooeditor16/layoutCardUnselected");
}

export function createTextButton(scene, x, y, text, onClick) {
    const button = addHoverButton(scene, 0, 0, "layoutConfirmButton", onClick);
    const label = scene.add.text(button.width / 2, button.height / 2, text, CARD_TEXT);
    label.setOrigin(0.5, 0.5);

    return scene.add.container(x, y, [button, label]);
}

function createCard(scene, x) {
    const background = addImage(scene, 0, 0, "layoutCardUnselected");
    background.setInteractive({ useHandCursor: true });

    const thumbnailFrame = addImage(scene, 8, 8, "layoutRendererBackground");
    const card = scene.add.container(x, CARD_Y, [background, thumbnailFrame]);
    card.background = background;
    card.thumbnailFrame = thumbnailFrame;

    return card;
}

function createThumbnail(scene, card, layout) {
    const frame = card.thumbnailFrame;
    const screenArea = { x: card.x + frame.x, y: card.y + frame.y, width: frame.width, height: frame.height };
    const thumbnail = createIglooPreview(scene, layout, THUMBNAIL_SCALE, screenArea);
    thumbnail.x -= card.x;
    thumbnail.y -= card.y;

    return thumbnail;
}

function addDeleteButton(scene, card, hiddenParts) {
    const prompt = scene.add.container(0, 0);
    addCardText(scene, prompt, 80, "Delete this igloo?", DELETE_TEXT);
    prompt.add(createTextButton(scene, 68, 140, "Delete", () => {
        sendRemoveIglooLayoutPacket(card.layoutId);
    }));
    showIglooPanel(prompt, false);

    const deleteButton = addHoverButton(scene, 275, 12, "removeIglooButton", () => {
        card.deleting = !card.deleting;
        showIglooPanel(prompt, card.deleting);
        for(const part of hiddenParts) {
            part.visible = !card.deleting;
        }

        setCardSelected(card, card.layoutId === scene.selectedLayout);
    });

    card.add([prompt, deleteButton]);
}

function addCardText(scene, parent, y, text, style) {
    const label = scene.add.text(CARD_CENTER_X, y, text, style);
    label.setOrigin(0.5, 0.5);
    parent.add(label);

    return label;
}

function addHoverButton(scene, x, y, frame, onClick) {
    const button = addImage(scene, x, y, frame);
    button.setInteractive({ useHandCursor: true });
    button.on("pointerover", () => button.setFrame(`iglooeditor16/${frame}Over`));
    button.on("pointerout", () => button.setFrame(`iglooeditor16/${frame}`));
    button.on("pointerup", onClick);

    return button;
}

function addImage(scene, x, y, frame) {
    const image = scene.add.image(x, y, "iglooeditor16", `iglooeditor16/${frame}`);
    image.setOrigin(0, 0);

    return image;
}
