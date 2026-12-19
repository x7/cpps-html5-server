import Phaser from "phaser";
import { ASSET_TYPES } from "../../assets/assetTypes.js";
import { loadThen } from "../../igloo/iglooFurniture.js";
import { findStamp } from "./stampCounts.js";

const COVER_PATH = "/shared/assets/interfaces/stampbook/covers";
const HIGHLIGHTS_PER_COLOUR = 3;
const TEXT_COLOURS = [
    0xF4B851, 0x00A981, 0x62ACC6, 0xA8DA6E, 0x7F7F7F, 0x008796,
    0x70552D, 0xDB4718, 0x223760, 0x00BCD2, 0x92BD5B, 0x964D8B,
    0x3A404C, 0x00A5C1, 0x76437B, 0x939496, 0x8A3D21, 0xFFB9C8
];

export const COVER_COLOURS = [1, 2, 3, 4, 5, 6];
export const COVER_PATTERNS = [0, 1, 2, 3, 4, 5, 6];
export const COVER_CLASPS = [1, 2, 3, 4, 5, 6];
export const DEFAULT_COVER = { colour: 1, highlight: 1, pattern: 0, clasp: 1, items: [] };
export const MAX_COVER_ITEMS = 6;

const ITEM_SCALE = 1.5;
const STAGE_RECT = new Phaser.Geom.Rectangle(100.2, 140.4, 1328.4, 757.4);

export function getColourHighlights(colour) {
    const first = (colour - 1) * HIGHLIGHTS_PER_COLOUR + 1;

    return [first, first + 1, first + 2];
}

function getCoverKey(style) {
    if(style.pattern > 0) {
        return `${style.colour}_${style.pattern}`;
    }

    return `${style.colour}`;
}

export function loadCoverArt(scene, style) {
    const key = getCoverKey(style);
    scene.assetManager.load({
        scene,
        type: ASSET_TYPES.MULTIATLAS,
        name: `stampbookCover_${key}`,
        paths: [`${COVER_PATH}/${key}.json`]
    });
}

export function showCoverStyle(scene, style) {
    scene.coverStyle = style;
    loadCoverArt(scene, style);
    loadThen(scene, () => {
        if(scene.coverStyle !== style) {
            return;
        }

        const key = getCoverKey(style);
        scene.coverColour.setTexture(`stampbookCover_${key}`, `cover/${key}`);
    });

    scene.coverHighlight.setFrame(`highlight/${style.highlight}`);
    scene.coverClaspIcon.setFrame(`clasp/${style.clasp}`);
    scene.coverClaspShade.setFrame(`claspShade/${style.clasp}`);

    const colour = `#${TEXT_COLOURS[style.highlight - 1].toString(16).padStart(6, "0")}`;
    for(const [, glow, main] of [scene.coverName, scene.coverStamps]) {
        glow.setColor(colour);
        main.setColor(colour);
    }
}

export function setCover(scene, cover) {
    scene.savedCover = cover;
    showCoverStyle(scene, cover);
    showCoverItems(scene, cover.items);
}

function showCoverItems(scene, items) {
    for(const item of scene.coverItems) {
        item.destroy();
    }

    scene.coverItems = [];
    const sorted = [...items].sort((a, b) => a.depth - b.depth);
    for(const data of sorted) {
        const stamp = findStamp(scene.look.stamps.categories, data.id);
        if(stamp == null) {
            continue;
        }

        const item = addCoverItem(scene, stamp, data.x * 2, data.y * 2);
        item.setAngle(data.rotation);
        keepOnCover(scene, item);
    }
}

export function addCoverItem(scene, stamp, x, y) {
    const item = scene.add.image(x, y, "stampbook", `stampbook/stamp/${stamp.id}`);
    item.setScale(ITEM_SCALE);
    item.stamp = stamp;
    scene.coverItemLayer.add(item);
    scene.coverItems.push(item);

    return item;
}

function keepOnCover(scene, item) {
    const bounds = item.getBounds();
    if(!isBlocked(scene, item, bounds)) {
        return;
    }

    const x = Math.max(bounds.centerX, STAGE_RECT.x + bounds.width / 2);
    const y = Math.max(bounds.centerY, STAGE_RECT.y + bounds.height / 2);
    item.setPosition(Math.min(x, STAGE_RECT.width - bounds.width), Math.min(y, STAGE_RECT.height - bounds.height));
}

export function isBlocked(scene, item, bounds) {
    if(!Phaser.Geom.Rectangle.ContainsRect(STAGE_RECT, bounds)) {
        return true;
    }

    const blockers = [scene.coverClasp, scene.coverWordmark, scene.coverClose, ...scene.coverName, ...scene.coverStamps];
    const others = scene.coverItems.filter((other) => other !== item);

    return [...blockers, ...others].some((blocker) => Phaser.Geom.Intersects.RectangleToRectangle(bounds, blocker.getBounds()));
}

export function getCoverSave(scene, style) {
    const items = scene.coverItems.map((item) => ({
        id: item.stamp.id,
        x: Math.round(item.x / 2),
        y: Math.round(item.y / 2),
        rotation: item.angle < 0 ? item.angle + 360 : item.angle,
        depth: scene.coverItemLayer.getIndex(item)
    }));

    return { colour: style.colour, highlight: style.highlight, pattern: style.pattern, clasp: style.clasp, items };
}
