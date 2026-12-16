const LEFT_EDGE = 5;
const RIGHT_EDGE = 13;
const ART_PADDING = 6;

export function addStatBar(scene, x, y, texture, frame, percent) {
    const bar = scene.add.nineslice(x, y, texture, frame, 0, 0, LEFT_EDGE, RIGHT_EDGE);
    bar.setOrigin(0, 0);
    bar.width = getStatBarWidth(bar, percent);

    return bar;
}

export function getStatBarWidth(bar, percent) {
    const fullWidth = bar.frame.cutWidth - ART_PADDING;

    return Math.max(fullWidth * Math.min(percent, 100) / 100 + ART_PADDING, LEFT_EDGE + RIGHT_EDGE);
}
