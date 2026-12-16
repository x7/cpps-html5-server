export const SAVE_KEY = "pufflelaunch.save";
export const PUFFLE_COLORS = ["blue", "pink", "black", "green", "purple", "red", "yellow", "white", "orange", "brown", "rainbow"];

export function readPuffles(puffles) {
    const result = puffles.map((puffle) => ({ id: puffle.id, name: puffle.name, typeID: PUFFLE_COLORS.indexOf(puffle.colour) }));

    return result.filter((puffle) => puffle.typeID >= 0);
}

export function readSave(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? {};
    } catch(e) {
        return {};
    }
}

export function isNumber(value) {
    return typeof value === "number" && Number.isFinite(value);
}
