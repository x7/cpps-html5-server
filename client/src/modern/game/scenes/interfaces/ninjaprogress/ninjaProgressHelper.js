import Phaser from "phaser";
import { getCardKey, loadCardArt } from "../../../../../shared/game/scenes/games/cardjitsu/ninjaCards";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { playSnowFilm } from "../videoplayer/videoPlayerHelper";
import { logOutToUnlockItems } from "../../unlockitems/unlockItemsHelper";
import { CARD_ART, CARD_BADGE, CARD_CROP, CARD_SLOTS, CARDS_PER_PAGE, FILM_GRID, PANEL_STATES, PANEL_TITLES, PANELS, PLAYED_VIEW, REDEEM_OVERLAY, SCROLL_LISTS, SNOW_FILMS, SNOW_PANEL, WHITE_EDGE, WINDOW_TEXTS, WINDOWS } from "./ninjaProgressData";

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

export function createRedeemOverlay(scene) {
    const { panel, close, title, body, notNow, logOut } = REDEEM_OVERLAY;
    const overlay = scene.add.container(0, 0);
    const hide = () => {
        overlay.visible = false;
    };

    const shade = scene.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
    shade.setOrigin(0, 0);
    shade.setInteractive();

    const panelImage = scene.add.image(panel.x, panel.y, "ninjaprogressredeem", "ninjaprogress/redeemPanel");
    panelImage.setOrigin(0, 0);

    const closeButton = scene.add.image(close.x, close.y, "ninjaprogress", "ninjaprogress/close");
    closeButton.setOrigin(0, 0);
    closeButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
    closeButton.on("pointerup", hide);
    overlay.add([shade, panelImage, closeButton]);

    const titleText = addBoxText(scene, overlay, title.box, title.text, title.style, "left");
    titleText.setShadow(1.4, 1.4, "#e9d39a", 1);
    addBoxText(scene, overlay, body.box, body.text, body.style, "left");

    addRedeemButton(scene, overlay, notNow, hide);
    addRedeemButton(scene, overlay, logOut, logOutToUnlockItems);
    overlay.visible = false;

    return overlay;
}

function addRedeemButton(scene, overlay, { x, y, frame, text }, onClick) {
    const button = scene.add.image(x, y, "ninjaprogressredeem", `ninjaprogress/${frame}`);
    button.setOrigin(0, 0);
    button.setInteractive({ useHandCursor: true });
    addButtonStates(button, `ninjaprogress/${frame}`);
    button.on("pointerup", onClick);

    const label = scene.add.text(x + button.width / 2, y + button.height / 2, text, { fontFamily: "cpBurbankSmallBold", fontSize: "28px", color: "#4a3015" });
    label.setOrigin(0.5, 0.5);
    overlay.add([button, label]);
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
    const position = data.position;
    const brown = "#240a03";

    const notPlayed = scene.add.container(0, 0);
    const notPlayedImage = scene.add.image(position.x, position.y, "ninjaprogress", "ninjaprogress/" + data.name + "NotPlayed");
    notPlayedImage.setOrigin(0, 0);
    notPlayed.add(notPlayedImage);
    addBoxText(scene, notPlayed, offsetBox(WINDOW_TEXTS.body, position), data.body, { font: "cpBurbankSmall", size: 24, color: brown });
    addArrowText(scene, notPlayed, position, data.progressArrow, "My progress", 20);

    const detail = scene.add.container(0, 0);
    const detailImage = scene.add.image(position.x, position.y, "ninjaprogress", "ninjaprogress/" + data.name + "Detail");
    detailImage.setOrigin(0, 0);
    detail.add(detailImage);

    const progress = addBoxText(scene, detail, offsetBox(data.progressBox, position), "0/" + data.total, { font: "cpBurbankSmall", size: data.progressSize, color: brown });
    scene.windowProgress[data.name] = progress;
    addArrowText(scene, detail, position, data.backArrow, "Go back", 24);
    detail.visible = false;

    parent.add([notPlayed, detail]);

    const createItems = data.name === "snow" ? createSnowItems : createEarnedItems;
    const items = createItems(scene, detail, data);
    const played = createPlayedView(scene, parent, data);
    const entry = { notPlayed: notPlayed, detail: detail, played: played, items: items, hasPlayed: false, showDetail: false };
    scene.windows[data.name] = entry;

    const left = position.x + 7;
    const right = position.x + notPlayedImage.width;
    const top = position.y + 448;
    const bottom = position.y + notPlayedImage.height;

    const corner = scene.add.zone((left + right) / 2, (top + bottom) / 2, right - left, bottom - top);
    corner.setInteractive({ useHandCursor: true });
    corner.on("pointerup", () => {
        entry.showDetail = !entry.showDetail;
        updateWindow(entry);
    });
    parent.add(corner);
}

function updateWindow(entry) {
    const front = !entry.showDetail;
    entry.detail.visible = entry.showDetail;
    entry.notPlayed.visible = front && !entry.hasPlayed;
    entry.played.view.visible = front && entry.hasPlayed;
}

function createPlayedView(scene, parent, data) {
    const position = data.position;
    const layout = PLAYED_VIEW;
    const view = scene.add.container(0, 0);

    const background = scene.add.image(position.x, position.y, data.atlas, `ninjaprogress/${data.name}Played`);
    background.setOrigin(0, 0);
    view.add(background);

    const progressPage = scene.add.container(0, 0);
    view.add(progressPage);

    addBoxText(scene, progressPage, offsetBox(layout.titleBox, position), "Next Reward", { font: "CandombeCyr", size: 24, color: "#240a03" });
    const count = addBoxText(scene, progressPage, offsetBox(layout.countBox, position), "0/" + data.total, { font: "cpBurbankSmall", size: data.progressSize, color: "#240a03" });

    const reward = scene.add.image(position.x + layout.reward.x, position.y + layout.reward.y, data.atlas, `ninjaprogress/${data.rewards[0]}`);
    reward.setOrigin(0.5, 0.5);

    const track = scene.add.image(position.x + layout.track.x, position.y + layout.track.y, "ninjaprogressbelts", "ninjaprogress/barTrack");
    track.setOrigin(0, 0);

    const fill = scene.add.image(track.x + layout.fill.x, track.y + layout.fill.y, "ninjaprogressbelts", "ninjaprogress/barFill");
    fill.setOrigin(0, 0);

    const percent = scene.add.text(fill.x + layout.percent.x, fill.y + layout.percent.y, "0%", { fontFamily: "cpBurbankSmallBold", fontSize: "15px", color: "#000000" });
    percent.setOrigin(0, 0.5);

    progressPage.add([reward, track, fill, percent]);
    const finalPages = data.finalPages.map((page) => createFinalPage(scene, view, position, page));
    addArrowText(scene, view, position, data.progressArrow, "My progress", 20);
    view.visible = false;
    parent.add(view);

    return { view: view, progressPage: progressPage, finalPages: finalPages, count: count, reward: reward, fill: fill, percent: percent };
}

function createFinalPage(scene, parent, position, { rank, frame, text, style, box }) {
    const page = scene.add.container(0, 0);
    page.rank = rank;
    page.visible = false;
    parent.add(page);

    const art = scene.add.image(position.x, position.y, "ninjaprogressfinal", "ninjaprogress/" + frame);
    art.setOrigin(0, 0);
    page.add(art);
    addBoxText(scene, page, offsetBox(box, position), text, style);

    return page;
}

// the arrow is part of the window art, the text goes right before it
function addArrowText(scene, parent, position, arrow, text, size) {
    const label = scene.add.text(position.x + arrow.x - 8, position.y + arrow.y - 2, text, { fontFamily: "cpBurbankSmallBold", fontSize: `${size}px`, color: "#806035" });
    label.setOrigin(1, 0.5);
    parent.add(label);
}

function offsetBox(box, position) {
    return { left: position.x + box.left, top: position.y + box.top, right: position.x + box.right };
}

function setPlayedView(played, data, rank, progress) {
    for(const page of played.finalPages) {
        page.visible = page.rank === rank;
    }

    played.progressPage.visible = rank < data.rewards.length;
    if(!played.progressPage.visible) {
        return;
    }

    played.count.text = getRankText(data, rank);
    played.reward.setFrame(`ninjaprogress/${data.rewards[rank]}`);

    const full = played.fill.frame.width;
    played.fill.cropWidth = PLAYED_VIEW.fillMin + (full - PLAYED_VIEW.fillMin) * progress / 100;
    clipImage(played.fill, played.fill.clipLeft ?? 0);
    played.percent.text = progress + "%";
}

function getRankText(data, rank) {
    return `${Math.min(rank, data.total)}/${data.total}`;
}

function createEarnedItems(scene, parent, { atlas, items, position }) {
    return items.map((item) => {
        const icon = scene.add.image(position.x + item.x, position.y + item.y, atlas, "ninjaprogress/" + item.frame);
        icon.setOrigin(0, 0);
        icon.visible = false;
        parent.add(icon);

        return icon;
    });
}

function createSnowItems(scene, parent, { atlas, items }) {
    const layout = SCROLL_LISTS.snowItems;
    const scroll = createScrollList(scene, parent, layout);
    const icons = items.map((frame) => addListImage(scene, parent, layout, atlas, frame));
    for(const icon of icons) {
        icon.visible = false;
    }

    scroll.images.push(...icons);

    return icons;
}

export function setWindowRank(scene, name, { hasStarted, rank, progress }) {
    const data = WINDOWS.find((window) => window.name === name);
    const entry = scene.windows[name];
    scene.windowProgress[name].text = getRankText(data, rank);
    entry.hasPlayed = hasStarted;
    setPlayedView(entry.played, data, rank, progress);
    updateWindow(entry);
    entry.items.forEach((icon, index) => {
        icon.visible = index < rank;
    });
}

function addListImage(scene, parent, { position, view }, atlas, frame) {
    const image = scene.add.image(position.x, position.y, atlas, "ninjaprogress/" + frame);
    addToList(parent, image, view);

    return image;
}

function addToList(parent, object, view) {
    object.setOrigin(0, 0);
    object.view = view;
    object.startY = object.y;
    object.clipLeft = 0;
    parent.add(object);
}

export function createFilms(scene, parent) {
    const scroll = createScrollList(scene, parent, SCROLL_LISTS.saga);
    scene.films = SNOW_FILMS.map((film, index) => createFilm(scene, parent, film, index));
    scroll.images.push(...scene.films.flat());
    scrollTo(scroll, 0);
}

function createFilm(scene, parent, { title }, index) {
    const { filmsPerRow, title: titlePlace, button: buttonPlace } = FILM_GRID;
    const view = SCROLL_LISTS.saga.view;
    const x = FILM_GRID.x + (index % filmsPerRow) * FILM_GRID.spacingX;
    const y = FILM_GRID.y + Math.floor(index / filmsPerRow) * FILM_GRID.spacingY;
    const image = addListImage(scene, parent, SCROLL_LISTS.saga, "ninjaprogresssnow", `film${index + 1}`);

    const label = scene.add.text(x + titlePlace.x, y + titlePlace.y, title, { fontFamily: "cpBurbankSmall", fontSize: "24px", color: "#240a03" });
    label.setPosition(Math.round(label.x - label.width / 2), Math.round(label.y - label.height / 2));
    addToList(parent, label, view);

    const button = scene.add.image(x + buttonPlace.x, y + buttonPlace.y, "ninjaprogresssnow", "ninjaprogress/filmPlay");
    button.setAlpha(buttonPlace.alpha);
    addToList(parent, button, view);
    button.setInteractive({
        hitArea: button,
        hitAreaCallback: (area, pointX, pointY) => scene.currentPanel === SNOW_PANEL && isShownAt(image, button.x + pointX, button.y + pointY),
        useHandCursor: true
    });
    addButtonStates(button, "ninjaprogress/filmPlay");
    button.on("pointerup", () => {
        playSnowFilm(scene.sceneManager, index + 1);
    });

    return [image, label, button];
}

function isShownAt(image, x, y) {
    const { view, frame } = image;
    if(y < view.y || y > view.y + view.height) {
        return false;
    }

    const left = image.x + frame.x;
    const top = image.y + frame.y;

    return x >= left && x <= left + frame.cutWidth && y >= top && y <= top + frame.cutHeight;
}

export function showFilms(scene, rank, ownedItems) {
    scene.films.forEach((parts, index) => {
        const film = SNOW_FILMS[index];
        const isUnlocked = rank >= film.rank || ownedItems.includes(film.item);
        for(const part of parts) {
            part.visible = isUnlocked;
        }
    });
}

export function createScrollList(scene, parent, data) {
    const view = data.view;
    const track = data.track;
    const list = addListImage(scene, parent, data, "ninjaprogress", data.frame);

    const bar = scene.add.image(track.x, track.top, "ninjaprogress", "ninjaprogress/scrollBar");
    bar.setOrigin(0, 0);
    bar.setInteractive({ draggable: true, useHandCursor: true });
    parent.add(bar);

    const scroll = {
        images: [list],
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

    return scroll;
}

function scrollTo(scroll, amount) {
    scroll.amount = Phaser.Math.Clamp(amount, 0, 1);
    scroll.bar.y = scroll.top + (scroll.bottom - scroll.top) * scroll.amount;
    for(const image of scroll.images) {
        image.y = image.startY - scroll.range * scroll.amount;
        clipImage(image, image.clipLeft);
    }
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
        if(child.isBadge) {
            child.alpha = child.x - CARD_BADGE.radius >= left ? 1 : 0;
            continue;
        }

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
            hideClippedButton(child, left);
            continue;
        }

        if(child.input != null) {
            child.input.enabled = child.x - child.width / 2 >= left;
        }
    }
}

function hideClippedButton(image, left) {
    if(image.input == null) {
        return;
    }

    image.alpha = image.x + image.width > left ? 1 : 0;
}

function clipImage(image, left) {
    image.clipLeft = left;

    const width = image.cropWidth ?? image.width;
    const cropX = Phaser.Math.Clamp((left - image.x) / image.scaleX + image.displayOriginX, 0, width);
    let cropY = 0;
    let cropH = image.height;

    if(image.view != null) {
        cropY = Math.max(image.view.y - image.y, 0);
        cropH = Math.max(Math.min(image.height, image.view.y + image.view.height - image.y) - cropY, 0);
    }

    image.setCrop(cropX, cropY, width - cropX, cropH);
}

export function createCardSlots(scene, parent) {
    scene.cardSlots = [];
    for(let position = 0; position < CARDS_PER_PAGE; position++) {
        const column = position % CARD_SLOTS.cardsPerRow;
        const row = Math.floor(position / CARD_SLOTS.cardsPerRow);
        const x = CARD_SLOTS.x + column * CARD_SLOTS.spacingX;
        const y = CARD_SLOTS.y + row * CARD_SLOTS.spacingY;
        scene.cardSlots.push(createCardSlot(scene, parent, x, y));
    }
}

function createCardSlot(scene, parent, x, y) {
    const outline = scene.add.sprite(x, y, "ninjaprogress", "ninjaprogress/powerOutline01");
    outline.setOrigin(0, 0);
    outline.play("ninjaprogress_power_outline");

    const card = scene.add.image(x + CARD_ART.x, y + CARD_ART.y, "__MISSING");
    card.setOrigin(0, 0);
    card.setScale(CARD_ART.scale);

    const badge = scene.add.container(x + CARD_BADGE.x, y + CARD_BADGE.y);
    badge.isBadge = true;
    const circle = scene.add.graphics();
    circle.fillStyle(0xcccccc, 1);
    circle.fillCircle(0, 0, CARD_BADGE.radius);
    circle.fillStyle(0xffffff, 1);
    circle.fillCircle(0, 0, CARD_BADGE.radius - 3);

    const quantity = scene.add.text(0, 0, "", { fontFamily: "cpBurbankSmallBold", fontSize: "24px", color: "#000000" });
    quantity.setOrigin(0.5, 0.5);
    badge.add([circle, quantity]);
    parent.add([outline, card, badge]);

    return { outline: outline, card: card, badge: badge, quantity: quantity, key: null };
}

function getPageCount(scene) {
    return Math.max(1, Math.ceil(scene.cards.length / CARDS_PER_PAGE));
}

export function showCardPage(scene, page) {
    const pages = getPageCount(scene);
    const start = (page - 1) * CARDS_PER_PAGE;
    const cards = scene.cards.slice(start, start + CARDS_PER_PAGE);

    for(let index = 0; index < scene.cardSlots.length; index++) {
        setCardSlot(scene, scene.cardSlots[index], cards[index]);
    }

    scene.cardPage = page;
    scene.pageCounter.text = page + "/" + pages;

    setPageButton(scene.pagePrev, "ninjaprogress/pagePrev", page > 1);
    setPageButton(scene.pageNext, "ninjaprogress/pageNext", page < pages);
}

export function turnCardPage(scene, direction) {
    showCardPage(scene, Phaser.Math.Clamp(scene.cardPage + direction, 1, getPageCount(scene)));
}

function setCardSlot(scene, slot, card) {
    slot.card.visible = false;
    slot.outline.visible = false;
    slot.badge.visible = false;
    slot.key = null;

    if(card == null) {
        return;
    }

    slot.key = getCardKey(card.id);
    loadCardArt(scene, card.id, (key) => {
        if(slot.key === key) {
            slot.card.setTexture(getShadowedCard(scene, key));
            clipImage(slot.card, slot.card.clipLeft ?? 0);
            slot.card.visible = true;
        }
    });

    slot.badge.visible = card.quantity > 1;
    slot.quantity.text = String(card.quantity);

    const color = scene.cardPower[card.id];
    if(color == null) {
        return;
    }

    slot.outline.visible = true;
    slot.outline.setTint(color);
    slot.outline.setTintMode(Phaser.TintModes.FILL);
}

function getShadowedCard(scene, key) {
    const shadowKey = key + "_modern";
    if(scene.textures.exists(shadowKey)) {
        return shadowKey;
    }

    const crop = CARD_CROP;
    const source = scene.textures.get(key).getSourceImage();
    const texture = scene.textures.createCanvas(shadowKey, crop.width + crop.shadow, crop.height + crop.shadow);
    const context = texture.getContext();

    const card = document.createElement("canvas");
    card.width = crop.width;
    card.height = crop.height;
    const cardCtx = card.getContext("2d");
    cardCtx.drawImage(source, crop.x, crop.y, crop.width, crop.height, 0, 0, crop.width, crop.height);
    removeWhiteEdge(cardCtx, crop.width, crop.height);

    context.drawImage(card, crop.shadow, crop.shadow);
    context.globalCompositeOperation = "source-in";
    context.fillStyle = `rgba(0, 0, 0, ${crop.shadowAlpha})`;
    context.fillRect(0, 0, texture.width, texture.height);
    context.globalCompositeOperation = "source-over";
    context.drawImage(card, 0, 0);
    texture.refresh();

    return shadowKey;
}

function isWhite(data, index) {
    return Math.min(data[index], data[index + 1], data[index + 2]) > WHITE_EDGE.min;
}

function removeWhiteEdge(context, width, height) {
    const image = context.getImageData(0, 0, width, height);
    const data = image.data;
    const removed = new Uint8Array(width * height);
    const queue = [];

    for(let y = 0; y < height; y++) {
        queue.push(y * width + width - 1);
    }

    for(let x = 0; x < width; x++) {
        queue.push((height - 1) * width + x);
    }

    while(queue.length > 0) {
        const position = queue.pop();
        if(removed[position] || !isWhite(data, position * 4)) {
            continue;
        }

        removed[position] = 1;
        data[position * 4 + 3] = 0;
        pushNeighbours(queue, position, width, height);
    }

    fixFringe(data, removed, width, height);
    context.putImageData(image, 0, 0);
}

function pushNeighbours(queue, position, width, height) {
    const x = position % width;
    const y = Math.floor(position / width);
    if(x > 0) {
        queue.push(position - 1);
    }

    if(y > 0) {
        queue.push(position - width);
    }

    if(x < width - 1) {
        queue.push(position + 1);
    }

    if(y < height - 1) {
        queue.push(position + width);
    }
}

function fixFringe(data, removed, width, height) {
    const off = WHITE_EDGE.inset;

    for(let position = 0; position < width * height; position++) {
        const x = position % width;
        const y = Math.floor(position / width);
        if(removed[position] || x < off || y < off || !touchesRemoved(removed, position, width, height)) {
            continue;
        }

        const index = position * 4;
        const inner = ((y - off) * width + x - off) * 4;
        data[index] = data[inner];
        data[index + 1] = data[inner + 1];
        data[index + 2] = data[inner + 2];
    }
}

function touchesRemoved(removed, position, width, height) {
    const near = [];
    pushNeighbours(near, position, width, height);

    return near.some((number) => removed[number]);
}

function setPageButton(button, frame, enabled) {
    button.input.enabled = enabled;
    button.setFrame(frame);

    if(!enabled) {
        button.setFrame(frame + "Off");
    }
}

export function createPanelContent(scene, panel, frame) {
    const layout = PANELS[panel];
    const title = PANEL_TITLES[panel];
    const contentX = layout.content.x;
    const contentY = layout.content.y;

    const panelContent = scene.add.container(0, 0);

    const panelBackground = scene.add.image(contentX, contentY, "ninjaprogress", `ninjaprogress/${frame}`);
    panelBackground.setOrigin(0, 0);
    panelContent.add(panelBackground);

    addPanelTitle(scene, panelContent, title.box, layout.title, title.size);
    scene.panels[panel] = { name: panel, content: panelContent };

    return panelContent;
}

export function createPanelScroll(scene, panel, frame) {
    const layout = PANELS[panel];
    const scrollX = layout.scroll.x;
    const scrollY = layout.scroll.y;
    const titleBox = layout.scrollTitle;

    const panelScroll = scene.add.container(scrollX, scrollY);

    const panelScrollButton = scene.add.image(0, 0, "ninjaprogress", `ninjaprogress/${frame}`);
    panelScrollButton.setOrigin(0, 0);
    panelScroll.add(panelScrollButton);

    const scrollTitleBox = {
        left: titleBox.left - scrollX,
        top: titleBox.top - scrollY,
        right: titleBox.right - scrollX
    };
    addScrollTitle(scene, panelScroll, scrollTitleBox, layout.title);

    panelScrollButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
    panelScrollButton.on("pointerup", () => {
        setPanel(scene, panel);
        scene.input.manager.resetCursor(null, true);
    });

    scene.panels[panel].scroll = panelScroll;
    scene.panels[panel].scrollButton = panelScrollButton;
}
