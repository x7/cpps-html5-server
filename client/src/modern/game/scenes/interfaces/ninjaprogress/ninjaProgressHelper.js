import Phaser from "phaser";
import cardsData from "../../../gamedata/interfaces/cards.json";
import { CARD_SLOTS, CARDS_PER_PAGE, PANEL_STATES, PANELS, SCROLL_LISTS } from "./ninjaProgressData";

const ORIGINS = { left: 0, center: 0.5, right: 1 };

export function addBoxText(scene, parent, box, text, style, align = "center") {
    const width = box.right - box.left;

    const label = scene.add.text(box.left + width * ORIGINS[align], box.top, text, {
        fontFamily: style.font,
        fontSize: style.size + "px",
        color: style.color,
        align: align,
        wordWrap: { width: width }
    });
    label.setOrigin(ORIGINS[align], 0);
    parent.add(label);

    return label;
}

export function addPanelTitle(scene, parent, box, text, size) {
    const shadow = addBoxText(scene, parent, box, text, { font: "CandombeCyr", size: size, color: "#000000" });
    shadow.x += 3;
    shadow.y += 2;
    addBoxText(scene, parent, box, text, { font: "CandombeCyr", size: size, color: "#ffffff" });
}

export function addScrollTitle(scene, parent, box, text) {
    const label = scene.add.text((box.left + box.right) / 2, box.top, text, {
        fontFamily: "cpBurbankSmallBold",
        fontSize: "20px",
        color: "#9a612e"
    });
    label.setOrigin(1, 0.5);
    label.setAngle(-90);
    parent.add(label);
}

export function createProgressWindow(scene, parent, data) {
    const pos = data.position;
    const brown = "#240a03";
    const buttonBrown = "#806035";

    const notPlayed = scene.add.container(0, 0);
    const notPlayedImage = scene.add.image(pos.x, pos.y, "ninjaprogress", "ninjaprogress/" + data.name + "NotPlayed");
    notPlayedImage.setOrigin(0, 0);
    notPlayed.add(notPlayedImage);
    addBoxText(scene, notPlayed, data.bodyBox, data.body, { font: "cpBurbankSmall", size: 24, color: brown });
    addBoxText(scene, notPlayed, data.buttonBox, "My progress", { font: "cpBurbankSmallBold", size: 20, color: buttonBrown }, "right");

    const detail = scene.add.container(0, 0);
    const detailImage = scene.add.image(pos.x, pos.y, "ninjaprogress", "ninjaprogress/" + data.name + "Detail");
    detailImage.setOrigin(0, 0);
    detail.add(detailImage);

    addBoxText(scene, detail, data.progressBox, "0/" + data.total, { font: "cpBurbankSmall", size: data.progressSize, color: brown });
    addBoxText(scene, detail, data.backBox, "Go back", { font: "cpBurbankSmallBold", size: 24, color: buttonBrown }, "right");
    detail.visible = false;

    parent.add([notPlayed, detail]);

    if(data.name === "snow") {
        createScrollList(scene, detail, SCROLL_LISTS.snowItems);
    }

    const left = data.buttonBox.left;
    const right = pos.x + notPlayedImage.width;
    const top = data.buttonBox.top - 10;
    const bottom = pos.y + notPlayedImage.height;

    const corner = scene.add.zone((left + right) / 2, (top + bottom) / 2, right - left, bottom - top);
    corner.setInteractive({ useHandCursor: true });
    corner.on("pointerup", () => {
        notPlayed.visible = !notPlayed.visible;
        detail.visible = !detail.visible;
    });
    parent.add(corner);
}

export function createScrollList(scene, parent, data) {
    const view = data.view;
    const track = data.track;

    const list = scene.add.image(data.position.x, data.position.y, "ninjaprogress", "ninjaprogress/" + data.frame);
    list.setOrigin(0, 0);
    list.view = view;
    list.startY = data.position.y;
    list.clipLeft = 0;
    parent.add(list);

    const bar = scene.add.image(track.x, track.top, "ninjaprogress", "ninjaprogress/scrollBar");
    bar.setOrigin(0, 0);
    bar.setInteractive({ draggable: true, useHandCursor: true });
    parent.add(bar);

    const scroll = {
        list: list,
        bar: bar,
        amount: 0,
        top: track.top,
        bottom: track.bottom - bar.height,
        range: Math.max(list.height - (view.y + view.height - list.startY), 0)
    };

    bar.on("drag", (pointer, dragX, dragY) => {
        scrollTo(scroll, (dragY - scroll.top) / (scroll.bottom - scroll.top));
    });

    scene.input.on("wheel", (pointer, objects, deltaX, deltaY) => {
        if(!parent.visible) {
            return;
        }

        const overX = pointer.x >= view.x && pointer.x <= track.x + bar.width;
        const overY = pointer.y >= view.y && pointer.y <= view.y + view.height;
        if(!overX || !overY) {
            return;
        }

        scrollTo(scroll, scroll.amount + Math.sign(deltaY) * 0.1);
    });

    scrollTo(scroll, 0);
}

function scrollTo(scroll, amount) {
    scroll.amount = Phaser.Math.Clamp(amount, 0, 1);
    scroll.bar.y = scroll.top + (scroll.bottom - scroll.top) * scroll.amount;
    scroll.list.y = scroll.list.startY - scroll.range * scroll.amount;
    clipImage(scroll.list, scroll.list.clipLeft);
}

export function setPanel(scene, panel, instant = false) {
    let duration = 2000;
    if(instant) {
        duration = 0;
    }

    for(const [name, open] of Object.entries(PANEL_STATES[panel])) {
        movePanel(scene, scene.panels[name], open, duration);
    }

    for(const name in scene.panels) {
        scene.panels[name].scrollButton.input.enabled = name !== panel;
    }

    scene.currentPanel = panel;
}

function movePanel(scene, entry, open, duration) {
    let x = PANELS[entry.name].scroll.x;
    if(!open) {
        x += 1080;
    }

    scene.tweens.killTweensOf(entry.scroll);
    scene.tweens.add({
        targets: entry.scroll,
        x: x,
        duration: duration,
        ease: "Quint.easeOut",
        onUpdate: () => {
            clipChildren(entry.content, entry.scroll.x + PANELS[entry.name].clipOffset);
        },
        onComplete: () => {
            clipChildren(entry.content, entry.scroll.x + PANELS[entry.name].clipOffset);
        }
    });
}

function clipChildren(container, left) {
    for(const child of container.list) {
        if(child.list != null) {
            clipChildren(child, left);
            continue;
        }

        if(child.type === "Text") {
            child.alpha = child.getBounds().left >= left ? 1 : 0;
            continue;
        }

        if(child.type === "Image" || child.type === "Sprite") {
            clipImage(child, left);
            continue;
        }

        if(child.input != null) {
            child.input.enabled = child.x - child.width / 2 >= left;
        }
    }
}

function clipImage(image, left) {
    image.clipLeft = left;

    const cropX = Phaser.Math.Clamp(left - image.x, 0, image.width);
    let cropY = 0;
    let cropH = image.height;

    if(image.view != null) {
        cropY = Math.max(image.view.y - image.y, 0);
        cropH = Math.max(Math.min(image.height, image.view.y + image.view.height - image.y) - cropY, 0);
    }

    image.setCrop(cropX, cropY, image.width - cropX, cropH);
}

export function createCardSlots(scene, parent) {
    const origin = CARD_SLOTS.origin;
    scene.cardSlots = [];

    for(const rowY of CARD_SLOTS.rows) {
        for(const colX of CARD_SLOTS.columns) {
            const outline = scene.add.sprite(origin.x + colX, origin.y + rowY, "ninjaprogress", "ninjaprogress/powerOutline01");
            outline.setOrigin(0, 0);
            outline.play("ninjaprogress_power_outline");

            const card = scene.add.image(origin.x + colX, origin.y + rowY, "ninjaprogress", "ninjaprogress/card1");
            card.setOrigin(0, 0);

            parent.add([outline, card]);
            scene.cardSlots.push({ outline: outline, card: card });
        }
    }
}

export function getStarterDeckSize() {
    return cardsData.starterDeck.length;
}

function getPageCount() {
    return Math.ceil(cardsData.starterDeck.length / CARDS_PER_PAGE);
}

export function showCardPage(scene, page) {
    const pages = getPageCount();
    const start = (page - 1) * CARDS_PER_PAGE;
    const cards = cardsData.starterDeck.slice(start, start + CARDS_PER_PAGE);

    for(let idx = 0; idx < scene.cardSlots.length; idx++) {
        setCardSlot(scene.cardSlots[idx], cards[idx]);
    }

    scene.cardPage = page;
    scene.pageCounter.text = page + "/" + pages;

    setPageButton(scene.pagePrev, "ninjaprogress/pagePrev", page > 1);
    setPageButton(scene.pageNext, "ninjaprogress/pageNext", page < pages);
}

export function turnCardPage(scene, direction) {
    showCardPage(scene, Phaser.Math.Clamp(scene.cardPage + direction, 1, getPageCount()));
}

function setCardSlot(slot, cardId) {
    slot.card.visible = cardId != null;
    slot.outline.visible = false;

    if(cardId == null) {
        return;
    }

    slot.card.setFrame("ninjaprogress/card" + cardId);

    const card = cardsData.cards[cardId];
    if(!card.power) {
        return;
    }

    const hex = cardsData.colors[card.color];
    slot.outline.visible = true;
    slot.outline.setTint(parseInt(hex.slice(1), 16));
    slot.outline.setTintMode(Phaser.TintModes.FILL);
}

function setPageButton(button, frame, enabled) {
    button.input.enabled = enabled;
    button.setFrame(frame);

    if(!enabled) {
        button.setFrame(frame + "Off");
    }
}
