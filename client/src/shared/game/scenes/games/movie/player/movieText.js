import { resolvePath } from "./scripts.js";
import { decompose, intersectBox, invert, placeObject, transformBox } from "./matrix.js";
import { current } from "./movieData.js";

const FIELD_PADDING = 2;
const SHADOW_PADDING = 4;
const MIN_FONT_SIZE = 2;
let measureContext = null;

export function drawText(movie, { clip, matrix, alpha, mask }) {
    const { field } = clip;
    const holder = clip.textObject ?? createText(movie, clip);
    const label = holder.first;
    const fontSize = clip.fontSize ?? field.size;
    const fontScale = Math.max(0.25, Math.round(Math.abs(decompose(matrix).scaleY) * 4) / 4);
    if(label.fontScale !== fontScale || label.fieldSize !== fontSize) {
        setFontScale(label, clip, fontSize, fontScale);
    }

    const text = getFieldText(clip);
    if(label.text !== text) {
        label.setText(text);
    }

    const [left, top, right] = field.bounds;
    const inset = FIELD_PADDING - getTextEdge(field);
    const anchors = {
        left: [left + inset, 0],
        justify: [left + inset, 0],
        center: [(left + right) / 2, 0.5],
        right: [right - inset, 1]
    };
    const [x, originX] = anchors[field.align];
    label.setOrigin(originX, 0);
    label.setScale(1 / fontScale);
    label.setAlpha(Math.min(1, alpha));
    holder.setVisible(true);
    const y = top + inset + (clip.offsetY ?? 0);
    placeObject(holder, label, matrix, x, y);
    cropText(label, mask == null ? null : transformBox(mask, invert(matrix)), x, y);

    return holder;
}

function cropText(label, mask, x, y) {
    if(mask == null) {
        label.setCrop();
        return;
    }

    const { fontScale, width, height } = label;
    const textX = label.originX * width;
    const box = mask.map((edge, index) => index % 2 === 0 ? (edge - x) * fontScale + textX : (edge - y) * fontScale);
    const [left, top, right, bottom] = intersectBox(box, [0, 0, width, height]);
    label.setCrop(left, top, Math.max(0, right - left), Math.max(0, bottom - top));
}

function createText(movie, clip) {
    const { field } = clip;
    const label = movie.scene.add.text(0, 0, String(clip.text), {
        fontFamily: getFontFamily(field),
        color: field.color,
        align: field.align === "justify" ? "left" : field.align
    });
    const holder = movie.scene.add.container(0, 0, [label]);
    movie.view.container.add(holder);
    movie.texts.add(clip);
    clip.textObject = holder;

    return holder;
}

function getFontFamily(field) {
    return (current.options.fontKey ?? "") + field.font;
}

export function getFieldText(clip) {
    if(clip.field.var == null) {
        return String(clip.text);
    }

    const path = clip.field.var.split(".");
    const name = path.pop();
    const owner = resolvePath(clip.parent, path.join("."));

    return String(owner?.vars[name] ?? "");
}

function setFontScale(label, clip, fontSize, fontScale) {
    const { field, glow } = clip;
    label.fontScale = fontScale;
    label.fieldSize = fontSize;
    if(Array.isArray(glow)) {
        label.setStroke(glow[0], glow[1] * fontScale);
    }

    label.setFontSize(`${fontSize * fontScale}px`);
    setTextEffects(label, field, fontScale);
    label.setLineSpacing(field.leading * fontScale);
    if(field.wrap) {
        label.setWordWrapWidth((field.bounds[2] - field.bounds[0] - FIELD_PADDING * 2) * fontScale, true);
    }
}

function setTextEffects(label, field, fontScale) {
    if(field.stroke != null) {
        const [width, color] = field.stroke;
        label.setStroke(color, width * fontScale);
    }

    if(field.shadow != null) {
        const [x, y, color] = field.shadow;
        label.setShadow(x * fontScale, y * fontScale, color, 0, field.stroke != null, field.stroke == null);
        label.setPadding(SHADOW_PADDING * fontScale);
    }

    if(field.metrics != null) {
        const [ascent, descent] = field.metrics.map((value) => value * field.size * fontScale);
        label.style.metrics = { ascent: ascent, descent: descent, fontSize: ascent + descent };
    }
}

function getTextEdge(field) {
    const strokeEdge = (field.stroke?.[0] ?? 0) / 2;

    return field.shadow == null ? strokeEdge : strokeEdge + SHADOW_PADDING;
}

export function localizeText(clip, value, verticalAlign) {
    if(clip == null) {
        return;
    }

    const { field } = clip;
    clip.text = String(value);
    clip.offsetY = 0;
    clip.fontSize = field.size;
    while(clip.fontSize > MIN_FONT_SIZE && !fitsField(field, clip.fontSize, clip.text)) {
        clip.fontSize--;
    }

    if(field.multiline) {
        return;
    }

    const space = getLineHeight(field, field.size) - getLineHeight(field, clip.fontSize) - 1;
    const offsets = { center: space / 2, bottom: space };
    clip.offsetY = offsets[verticalAlign] ?? 1;
}

export function getTextWidth(clip) {
    if(clip?.field == null) {
        return undefined;
    }

    return measureText(clip.field, clip.fontSize ?? clip.field.size, String(clip.text)).width;
}

export function getLineCount({ field, text }) {
    const width = field.bounds[2] - field.bounds[0] - FIELD_PADDING * 2;

    return countLines(field, field.size, text, width);
}

function measureText(field, fontSize, text) {
    measureContext ??= document.createElement("canvas").getContext("2d");
    measureContext.font = `${fontSize}px ${getFontFamily(field)}`;

    return measureContext.measureText(text);
}

function getLineHeight(field, fontSize) {
    const metrics = measureText(field, fontSize, "Ag");

    return metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent;
}

function fitsField(field, fontSize, text) {
    const padding = FIELD_PADDING * 2;
    const width = field.bounds[2] - field.bounds[0] - padding;
    const height = field.bounds[3] - field.bounds[1] - padding;
    const lines = field.multiline ? countLines(field, fontSize, text, width) : 1;
    if(lines * getLineHeight(field, fontSize) + (lines - 1) * field.leading > height) {
        return false;
    }

    return field.multiline || measureText(field, fontSize, text).width <= width;
}

function countLines(field, fontSize, text, width) {
    return text.split("\n").reduce((count, paragraph) => count + countWrappedLines(field, fontSize, paragraph, width), 0);
}

function countWrappedLines(field, fontSize, paragraph, width) {
    let lines = 1;
    let line = "";
    for(const word of paragraph.split(" ")) {
        const longer = line === "" ? word : `${line} ${word}`;
        const wraps = line !== "" && measureText(field, fontSize, longer).width > width;
        lines += wraps ? 1 : 0;
        line = wraps ? word : longer;
    }

    return lines;
}
