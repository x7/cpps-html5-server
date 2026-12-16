import { drawLeaf } from "./movieRenderer.js";
import { createHiddenSlot, createSlot } from "./pieces.js";

export function drawInMaskGroup(view, leaf, layer) {
    const group = view.maskGroups.get(leaf.shape.clip) ?? createMaskGroup(view, leaf.shape.clip);
    if(group.used === 0) {
        group.container.setVisible(true);
        layer.push(group.container);
        drawLeaf(view, group.maskSlot, { key: leaf.shape.key, matrix: leaf.shape.matrix, alpha: 1 });
    }

    const slot = group.slots[group.used] ?? createSlot(view.scene, group.container);
    group.slots[group.used++] = slot;
    drawLeaf(view, slot, leaf);
}

function createMaskGroup(view, maskClip) {
    const container = view.scene.add.container(0, 0);
    const maskSlot = createHiddenSlot(view.scene);
    view.container.add(container);
    container.enableFilters();
    container.filters.external.addMask(maskSlot.holder);

    const group = { container: container, maskSlot: maskSlot, slots: [], used: 0 };
    view.maskGroups.set(maskClip, group);

    return group;
}

export function hideUnusedMaskGroups(view, layers) {
    for(const [maskClip, group] of view.maskGroups) {
        if(maskClip.removed) {
            group.container.destroy();
            group.maskSlot.holder.destroy();
            view.maskGroups.delete(maskClip);
            continue;
        }

        for(const slot of group.slots.slice(group.used)) {
            slot.holder.setVisible(false);
        }

        if(group.used === 0) {
            group.container.setVisible(false);
            layers.push(group.container);
        }
    }
}

export function destroyMasks(view) {
    for(const group of view.maskGroups.values()) {
        group.maskSlot.holder.destroy();
    }

    view.maskGroups.clear();
}
