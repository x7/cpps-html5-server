const OUTFIT_SLOTS = ["head", "face", "neck", "body", "hand", "feet"];

export function getSecretFrame(table, items, frame) {
    const hacks = table[frame];
    if(hacks == null) {
        return frame;
    }

    return hacks[getOutfitKey(items)] ?? frame;
}

function getOutfitKey(items) {
    return OUTFIT_SLOTS.map((slot) => normalizeItem(items[slot] ?? 0)).join("|");
}

function normalizeItem(itemId) {
    const id = Number(itemId);
    if((id > 10000 && id < 20000) || (id >= 30000 && id < 40000)) {
        return id - 10000;
    }

    return id;
}
