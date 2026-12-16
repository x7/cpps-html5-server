import moveItems from "../gamedata/penguin/specialMoveItems.json";

const OUTFIT_SLOTS = ["head", "face", "neck", "body", "hand", "feet"];

export function findSpecialMove(moves, wornItems) {
    return moves.find((move) => move.outfits.some((outfit) => isWearing(wornItems, outfit)));
}

function isWearing(wornItems, outfit) {
    return OUTFIT_SLOTS.every((slot) => {
        const wornItem = getOriginalItem(Number(wornItems[slot] ?? 0));
        const allowedItems = outfit[slot] ?? ["nothing"];

        return allowedItems.some((name) => moveItems[name] === wornItem);
    });
}

function getOriginalItem(itemId) {
    const isUnlockable = (itemId > 10000 && itemId < 20000) || (itemId >= 30000 && itemId < 40000);

    return isUnlockable ? itemId - 10000 : itemId;
}
