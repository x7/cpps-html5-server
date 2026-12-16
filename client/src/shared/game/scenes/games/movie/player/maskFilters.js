import { current, getGroupKey } from "./movieState.js";
import { createHiddenSlot, placePiece } from "./pieces.js";

export function applyMaskFilter(view, slot, shapes) {
    if(slot.maskFilter != null) {
        slot.maskFilter.active = shapes.length > 0;
    }

    if(shapes.length === 0) {
        return;
    }

    if(slot.maskFilter == null) {
        slot.maskHolder = view.scene.make.container({}, false);
        slot.maskFilter = slot.image.enableFilters().filters.external.addMask(slot.maskHolder);
        slot.maskParts = [];
    }

    while(slot.maskParts.length < shapes.length) {
        slot.maskParts.push(createHiddenSlot(view.scene, slot.maskHolder));
    }

    slot.maskParts.forEach((part, i) => drawMaskPart(view, part, shapes[i]));
}

function drawMaskPart(view, part, shape) {
    const piece = current.movie.pieces[shape?.key];
    if(piece == null || !view.scene.textures.exists(getGroupKey(piece.g))) {
        part.holder.setVisible(false);
        return;
    }

    placePiece(part, shape.key, shape.matrix);
}
