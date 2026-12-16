import Phaser from 'phaser';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { getCardKey, getCardPower, loadCardArt, preloadCardPower } from '../../../../../shared/game/scenes/games/cardjitsu/ninjaCards.js';

const FRAME_TIME = 1000 / 24;
const UNROLLED_FRAME = 14;
const OPENED_FRAME = 20;
const CLOSE_FRAME = 21;
const LAST_FRAME = 30;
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

const BOOK_AREA = { x: 174, y: 269, width: 1168, height: 544 };
const PANEL_SLIDE = { closedY: 495, openY: 1072 };
const BAR_SLIDE = { closedY: 214, openY: 791 };

export function preloadBook(scene) {
    preloadCardPower(scene);
}

function getCardDetails(cards, power) {
    const owned = cards.filter((card) => power[card.id] != null).length;

    return `Cards Collected: ${cards.length}\nPower Cards: ${owned} of ${Object.keys(power).length}`;
}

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

function createSlot(scene, content, index) {
    const x = CARDS_X + (index % COLUMNS) * CARD_STEP_X;
    const y = CARDS_Y + Math.floor(index / COLUMNS) * CARD_STEP_Y;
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

function speedUp(progress, startSpeed) {
    return progress * (startSpeed + (1 - startSpeed) * progress);
}

function getRollProgress(frame) {
    const isOpening = frame < CLOSE_FRAME;
    const progress = isOpening ? (frame - 1) / (UNROLLED_FRAME - 1) : (LAST_FRAME - frame) / (LAST_FRAME - CLOSE_FRAME);
    const startSpeed = isOpening ? 0.2 : 0;

    return {
        bar: speedUp(Math.min(progress, 1), startSpeed),
        panel: speedUp(Math.min(progress, 1), startSpeed + 0.2)
    };
}

function setFrame(state, frame) {
    const { layout, maskShape, panel, bar } = state;
    const progress = getRollProgress(frame);
    const isOpen = frame > UNROLLED_FRAME && frame <= OPENED_FRAME;
    const barFrame = isOpen ? "barOpen" : "bar";
    state.frame = frame;

    maskShape.clear();
    maskShape.fillStyle(0xffffff);
    maskShape.fillRect(BOOK_AREA.x, BOOK_AREA.y, BOOK_AREA.width, BOOK_AREA.height * progress.bar);

    panel.setPosition(layout.panel.x, layout.panel.y + Phaser.Math.Linear(PANEL_SLIDE.closedY, PANEL_SLIDE.openY, progress.panel));
    bar.setFrame("ninjaprogress/" + barFrame);
    bar.setPosition(646 + layout[barFrame].x, layout[barFrame].y + Phaser.Math.Linear(BAR_SLIDE.closedY, BAR_SLIDE.openY, progress.bar));
}

function showPage(state, page) {
    const pages = Math.ceil(state.cards.length / PER_PAGE);
    if(page < 1 || page > Math.max(pages, 1)) {
        return;
    }

    state.page = page;
    const shown = state.cards.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    state.slots.forEach((slot, index) => {
        showSlot(state, slot, shown[index]);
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
