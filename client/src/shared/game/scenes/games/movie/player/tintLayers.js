export function resetTintLayers(view) {
    for(const layer of view.tintLayers.values()) {
        layer.used = false;
        layer.container.list.length = 0;
    }
}

export function getTintLayer(view, clip, layers) {
    const layer = view.tintLayers.get(clip) ?? createTintLayer(view, clip);
    if(!layer.used) {
        const [red, green, blue] = clip.tint.mult;
        const [redAdd, greenAdd, blueAdd] = clip.tint.add;
        layer.used = true;
        layer.filter.colorMatrix.set([red, 0, 0, 0, redAdd, 0, green, 0, 0, greenAdd, 0, 0, blue, 0, blueAdd, 0, 0, 0, 1, 0]);
        layer.container.setVisible(true);
        layers.push(layer.container);
    }

    return layer.container.list;
}

function createTintLayer(view, clip) {
    const container = view.scene.add.container(0, 0);
    view.container.add(container);
    container.enableFilters();

    const layer = { container: container, filter: container.filters.external.addColorMatrix(), used: false };
    view.tintLayers.set(clip, layer);

    return layer;
}

export function hideUnusedTintLayers(view, layers) {
    for(const [clip, layer] of view.tintLayers) {
        if(clip.removed) {
            layer.container.list.length = 0;
            layer.container.destroy();
            view.tintLayers.delete(clip);
            continue;
        }

        if(!layer.used) {
            layer.container.setVisible(false);
            layers.push(layer.container);
        }
    }
}
