import Phaser from 'phaser';

export function addScrollList(scene, opts) {
    const { content, area, bar, up, down, track, step } = opts;
    const mask = scene.make.graphics({}, false);
    mask.fillStyle(0xffffff);
    mask.fillRect(area.x, area.y, area.width, area.height);
    content.enableFilters();
    content.filters.external.addMask(mask);

    const state = { content, area, mask, bar, step, top: track.y, bottom: track.y + track.height - bar.height, originY: content.y, scrollHeight: 0, drag: null };
    if(bar == null) {
        return state;
    }

    bar.setInteractive({ useHandCursor: true });
    up.setInteractive({ pixelPerfect: true, useHandCursor: true });
    down.setInteractive({ pixelPerfect: true, useHandCursor: true });

    bar.on("pointerdown", (pointer) => {
        state.drag = { y: localY(bar, pointer), barY: bar.y };
    });

    up.on("pointerdown", () => {
        moveBar(state, bar.y - step);
    });

    down.on("pointerdown", () => {
        moveBar(state, bar.y + step);
    });

    scene.input.on("pointermove", (pointer) => {
        if(state.drag == null) {
            return;
        }

        moveBar(state, state.drag.barY + localY(bar, pointer) - state.drag.y);
    });

    scene.input.on("pointerup", () => {
        state.drag = null;
    });

    return state;
}

function localY(child, pointer) {
    return child.parentContainer.pointToContainer(pointer).y;
}

function moveBar(state, y) {
    const bar = state.bar;
    bar.y = Phaser.Math.Clamp(y, state.top, state.bottom);
    if(state.scrollHeight <= 0) {
        return;
    }

    const pct = (bar.y - state.top) / (state.bottom - state.top);
    state.content.y = state.originY - state.scrollHeight * pct;
}

export function setScrollHeight(state, contentHeight) {
    state.scrollHeight = contentHeight - state.area.height;
    if(state.bar) {
        state.bar.visible = state.scrollHeight > 0;
    }
}

export function resetScroll(state) {
    state.content.y = state.originY;
    if(state.bar) {
        state.bar.y = state.top;
    }
}

export function syncScrollMask(state) {
    const parent = state?.content.parentContainer;
    if(parent == null) {
        return;
    }

    const matrix = parent.getWorldTransformMatrix().decomposeMatrix();
    state.mask.setPosition(matrix.translateX, matrix.translateY);
    state.mask.setRotation(matrix.rotation);
    state.mask.setScale(matrix.scaleX, matrix.scaleY);
}
