import Phaser from 'phaser';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { getCardKey, getCardPower, loadCardArt, preloadCardPower } from '../../../../../shared/game/scenes/games/cardjitsu/ninjaCards.js';

const FRAME_TIME = 1000 / 24;
const OPENED_FRAME = 20;
const CLOSE_FRAME = 21;
const LAST_FRAME = 30;
const BAR_OPEN_FRAMES = [15, 20];
const DULL_ALPHA = 0.5;

const ROWS = 3;
const COLUMNS = 5;
const PER_PAGE = ROWS * COLUMNS;
const CARDS_X = 213.9;
const CARDS_Y = 300;
const CARD_STEP_X = 190.2;
const CARD_STEP_Y = 167;
const CARD_ART = { x: -18, y: -12 };
const QUANTITY = { x: 128.4, y: 125.8 };
const GLOW_ANIM = "ninjaprogress_glow";
const GLOW_FRAMES = 10;

// CardsView timeline, frames 1-30 in Flash units
const MASK_X = [...Array(14).fill(87.05), ...Array(16).fill(87.3)];
const MASK_Y = [...Array(14).fill(134.35), ...Array(6).fill(135.35), 135.3, 135.25, 135.1, 135, 134.9, 134.75, 134.65, 134.55, 134.45, 134.3];
const MASK_SCALE = [0.0074, 0.0272, 0.0565, 0.0951, 0.1431, 0.2005, 0.2672, 0.3433, 0.4288, 0.5236, 0.6277, 0.7413, 0.8642, 0.9966, ...Array(7).fill(0.9962), 0.826, 0.6274, 0.4583, 0.3151, 0.1936, 0.0982, 0.0319, 0.0099, 0.0037];
const PANEL_Y = [247.05, 255.65, 266.6, 279.7, 295.15, 312.8, 332.7, 354.85, 379.25, 405.9, 434.75, 465.95, 499.3, 535, ...Array(7).fill(536), 481.4, 432.45, 389.25, 351.8, 319.95, 293.9, 273.6, 258.95, 250.05];
const BAR_Y = [106.9, 112.65, 121.15, 132.3, 146.25, 162.9, 182.25, 204.3, 229.1, 256.6, 286.85, 319.8, 355.45, 393.8, ...Array(7).fill(395.55), 335, 281.55, 235.2, 196, 163.95, 139, 121.2, 110.5, 106.9];
const MASK_WIDTH = 50 * 11.84 * 0.9865;
const MASK_HEIGHT = 50 * 5.441;

export function preloadBook(scene) {
    preloadCardPower(scene);
}

function getCardDetails(cards, power) {
    const owned = cards.filter((card) => power[card.id] != null).length;

    return `Cards Collected: ${cards.length}\nPower Cards: ${owned} of ${Object.keys(power).length}`;
}

// powerCardClip sparkle, keeps playing while the card itself is stopped
function createGlowAnimation(scene) {
    if(scene.anims.exists(GLOW_ANIM)) {
        return;
    }

    const frames = [];
    for(let i = 1; i <= GLOW_FRAMES; i++) {
        frames.push({ key: "ninjaprogress", frame: "ninjaprogress/glow_" + i });
    }

    scene.anims.create({ key: GLOW_ANIM, frames: frames, frameRate: 24, repeat: -1 });
}

export function createBook(scene, layout) {
    const book = scene.add.container(0, 0);
    const content = scene.add.container(0, 0);
    const panel = scene.add.image(0, 0, "ninjaprogress", "ninjaprogress/panel").setOrigin(0, 0);
    const track = scene.add.image(layout.scrollTrack.x, layout.scrollTrack.y, "ninjaprogress", "ninjaprogress/scrollTrack").setOrigin(0, 0);
    const up = createButton(scene, layout, "scrollUp");
    const down = createButton(scene, layout, "scrollDown");
    content.add([panel, track, up, down]);

    createGlowAnimation(scene);
    const slots = [];
    for(let i = 0; i < PER_PAGE; i++) {
        slots.push(createSlot(scene, content, i));
    }

    const maskShape = scene.make.graphics({}, false);
    content.enableFilters();
    content.filters.external.addMask(maskShape);

    const bar = scene.add.image(0, 0, "ninjaprogress", "ninjaprogress/bar").setOrigin(0, 0);
    const details = scene.add.text(212.6, 171.6, "", { fontFamily: "cpBurbankSmall", fontSize: "26px", color: "#ffffff" });
    const closeZone = scene.add.zone(646, 802, 192, 74).setOrigin(0, 0);
    closeZone.setInteractive({ useHandCursor: true });
    book.add([content, bar, details, closeZone]);
    book.visible = false;

    const state = { scene, layout, power: getCardPower(scene), book, panel, bar, up, down, slots, maskShape, details, closeZone, cards: [], page: 1, frame: 1, timer: null, onDone: null };

    up.on("pointerup", () => {
        showPage(state, state.page - 1);
    });

    down.on("pointerup", () => {
        showPage(state, state.page + 1);
    });

    closeZone.on("pointerup", () => {
        closeBook(state);
    });

    return state;
}

function createButton(scene, layout, name) {
    const button = scene.add.image(layout[name].x, layout[name].y, "ninjaprogress", "ninjaprogress/" + name).setOrigin(0, 0);
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(button, "ninjaprogress/" + name);

    return button;
}

function createSlot(scene, content, idx) {
    const x = CARDS_X + (idx % COLUMNS) * CARD_STEP_X;
    const y = CARDS_Y + Math.floor(idx / COLUMNS) * CARD_STEP_Y;
    const glow = scene.add.sprite(x + CARD_ART.x, y + CARD_ART.y, "ninjaprogress", "ninjaprogress/glow_1").setOrigin(0, 0);
    glow.setTintMode(Phaser.TintModes.FILL);
    glow.play(GLOW_ANIM);
    glow.visible = false;
    const art = scene.add.image(x + CARD_ART.x, y + CARD_ART.y, "__MISSING").setOrigin(0, 0);
    const quantity = scene.add.text(x + QUANTITY.x, y + QUANTITY.y, "", { fontFamily: "cpBurbankSmallBold", fontSize: "30px", color: "#ffffff" }).setOrigin(1, 0);
    art.visible = false;
    content.add([glow, art, quantity]);

    return { glow, art, quantity };
}

export function setBookCards(state, cards) {
    state.cards = cards;
    state.details.text = getCardDetails(cards, state.power);
}

export function openBook(state, onDone) {
    state.onDone = onDone;
    state.book.visible = true;
    state.closeZone.input.enabled = false;
    showPage(state, 1);
    playFrames(state, 1, OPENED_FRAME, () => {
        state.closeZone.input.enabled = true;
    });
}

function closeBook(state) {
    state.closeZone.input.enabled = false;
    playFrames(state, CLOSE_FRAME, LAST_FRAME, () => {
        setFrame(state, 1);
        state.book.visible = false;
        state.onDone?.();
    });
}

function playFrames(state, from, to, onEnd) {
    state.timer?.remove();
    setFrame(state, from);
    state.timer = state.scene.time.addEvent({
        delay: FRAME_TIME,
        repeat: to - from - 1,
        callback: () => {
            setFrame(state, state.frame + 1);
            if(state.frame === to) {
                onEnd();
            }
        }
    });
}

function setFrame(state, frame) {
    const idx = frame - 1;
    const open = frame >= BAR_OPEN_FRAMES[0] && frame <= BAR_OPEN_FRAMES[1];
    const barFrame = open ? "barOpen" : "bar";
    state.frame = frame;

    state.maskShape.clear();
    state.maskShape.fillStyle(0xffffff);
    state.maskShape.fillRect(MASK_X[idx] * 2, MASK_Y[idx] * 2, MASK_WIDTH * 2, MASK_HEIGHT * MASK_SCALE[idx] * 2);

    state.panel.setPosition(0.7 + state.layout.panel.x, PANEL_Y[idx] * 2 + state.layout.panel.y);
    state.bar.setFrame("ninjaprogress/" + barFrame);
    state.bar.setPosition(645.6 + state.layout[barFrame].x, BAR_Y[idx] * 2 + state.layout[barFrame].y);
}

// Pagination + CardsView.handlePageChange
function showPage(state, page) {
    const pages = Math.ceil(state.cards.length / PER_PAGE);
    if(page < 1 || page > Math.max(pages, 1)) {
        return;
    }

    state.page = page;
    const shown = state.cards.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    state.slots.forEach((slot, idx) => {
        showSlot(state, slot, shown[idx]);
    });

    setScrollEnabled(state.up, page !== 1);
    setScrollEnabled(state.down, page === 1 || page !== pages);
}

function setScrollEnabled(button, enabled) {
    button.alpha = enabled ? 1 : DULL_ALPHA;
    button.input.enabled = enabled;
}

function showSlot(state, slot, card) {
    const scene = state.scene;
    slot.art.visible = false;
    slot.glow.visible = false;
    slot.quantity.text = "";
    if(card == null) {
        return;
    }

    const color = state.power[card.id];
    slot.glow.visible = color != null;
    slot.glow.setTint(color ?? 0xffffff);

    slot.quantity.text = card.quantity > 1 ? String(card.quantity) : "";
    slot.key = getCardKey(card.id);
    loadCardArt(scene, card.id, (key) => {
        if(slot.key === key) {
            setSlotArt(slot, key);
        }
    });
}

function setSlotArt(slot, key) {
    slot.art.setTexture(key);
    slot.art.visible = true;
}
