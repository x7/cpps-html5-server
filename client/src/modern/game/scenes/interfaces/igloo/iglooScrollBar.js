import Phaser from "phaser";
import { setContainerInput } from "../../../../../shared/game/scenes/buttonHelper.js";

const BAR = { size: 32, line: 4, radius: 16, minHandle: 50 };

export const SCROLL_BAR_SIZE = BAR.size;

export function createScrollBar(scene, parent, options) {
    const { x, y, length, colors, onScroll } = options;
    const track = scene.add.graphics();
    const handle = scene.add.graphics();
    const left = scene.add.graphics();
    const right = scene.add.graphics();
    const bar = scene.add.container(x, y, [track, handle, left, right]);
    bar.angle = options.angle ?? 0;
    parent.add(bar);

    const bounds = { start: BAR.size, width: length - BAR.size * 2 };
    const state = { bar, track, handle, left, right, bounds, length, colors, onScroll, position: 0, handleX: bounds.start, handleWidth: bounds.width };
    drawTrack(state);
    drawArrow(state, left, 0, false, colors.fill);
    drawArrow(state, right, length - BAR.size, true, colors.fill);

    left.setInteractive(new Phaser.Geom.Circle(BAR.radius, BAR.radius, BAR.radius), Phaser.Geom.Circle.Contains);
    right.setInteractive(new Phaser.Geom.Circle(length - BAR.radius, BAR.radius, BAR.radius), Phaser.Geom.Circle.Contains);
    setupArrow(state, left, 0, false, -1);
    setupArrow(state, right, length - BAR.size, true, 1);
    setupHandle(scene, state);

    return state;
}

export function showScrollBar(state, shown, ratio, position) {
    state.bar.visible = shown;
    state.position = position;
    setContainerInput(state.bar, isOnScreen(state.bar));
    if(!shown) {
        return;
    }

    state.handleWidth = Math.max(BAR.minHandle, ratio * state.bounds.width);
    state.handle.input.hitArea.setSize(state.handleWidth, BAR.size);
    state.handleX = state.bounds.start + position * (state.bounds.width - state.handleWidth);
    state.handle.x = state.handleX;
    drawHandle(state, state.colors.fill);
}

function isOnScreen(object) {
    let current = object;
    while(current != null) {
        if(!current.visible) {
            return false;
        }

        current = current.parentContainer;
    }

    return true;
}

function setupArrow(state, arrow, x, flipped, direction) {
    const { colors } = state;
    arrow.input.cursor = "pointer";
    arrow.on("pointerover", () => drawArrow(state, arrow, x, flipped, colors.over));
    arrow.on("pointerout", () => drawArrow(state, arrow, x, flipped, colors.fill));
    arrow.on("pointerdown", () => drawArrow(state, arrow, x, flipped, colors.down));
    arrow.on("pointerup", () => {
        drawArrow(state, arrow, x, flipped, colors.over);
        moveHandle(state, state.handleX + state.handleWidth * direction);
    });
}

function setupHandle(scene, state) {
    const { handle, colors } = state;
    handle.setInteractive(new Phaser.Geom.Rectangle(0, 0, 1, BAR.size), Phaser.Geom.Rectangle.Contains);
    handle.input.cursor = "pointer";
    scene.input.setDraggable(handle);
    handle.on("pointerover", () => drawHandle(state, colors.over));
    handle.on("pointerout", () => drawHandle(state, colors.fill));
    handle.on("dragstart", () => drawHandle(state, colors.down));
    handle.on("drag", (pointer, dragX) => {
        moveHandle(state, dragX);
    });

    handle.on("dragend", () => drawHandle(state, colors.fill));
}

function moveHandle(state, x) {
    const { start, width } = state.bounds;
    const range = width - state.handleWidth;
    const clamped = Phaser.Math.Clamp(x, start, start + range);
    if(range <= 0) {
        return;
    }

    state.handleX = clamped;
    state.handle.x = clamped;
    state.position = Math.round((clamped - start) / range * 10000) / 10000;
    state.onScroll(state.position);
}

function drawTrack(state) {
    const { track, length, colors } = state;
    track.clear();
    track.lineStyle(BAR.line, colors.track, 1);
    track.strokeRoundedRect(BAR.line / 2, BAR.line / 2, length - BAR.line, BAR.size - BAR.line, BAR.radius - BAR.line / 2);
}

function drawHandle(state, fill) {
    const { handle, handleWidth, colors } = state;
    handle.clear();
    handle.fillStyle(colors.line, 1);
    handle.fillRoundedRect(0, 0, handleWidth, BAR.size, BAR.radius);
    handle.fillStyle(fill, 1);
    handle.fillRoundedRect(BAR.line, BAR.line, handleWidth - BAR.line * 2, BAR.size - BAR.line * 2, BAR.radius - BAR.line);

    const lines = 5;
    const gap = 2;
    const width = lines * BAR.line + (lines - 1) * gap;
    const x = (handleWidth - width) / 2 + gap;
    const y = (BAR.size - 10) / 2;
    handle.lineStyle(BAR.line, colors.line, 1);
    for(let index = 0; index < lines; index++) {
        const lineX = x + index * (BAR.line + gap);
        handle.lineBetween(lineX, y, lineX, y + 10);
    }
}

function drawArrow(state, arrow, x, flipped, fill) {
    const { colors } = state;
    const radius = BAR.radius;
    arrow.clear();
    arrow.fillStyle(colors.line, 1);
    arrow.fillCircle(x + radius, radius, radius);
    arrow.fillStyle(fill, 1);
    arrow.fillCircle(x + radius, radius, radius - BAR.line);
    arrow.fillStyle(colors.line, 1);

    const direction = flipped ? 1 : -1;
    arrow.fillTriangle(x + radius - 4 * direction, radius - 7, x + radius - 4 * direction, radius + 7, x + radius + 6 * direction, radius);
}
