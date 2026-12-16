export const ASSET_KEY = "pufflescape_";
export const ASSET_PATH = "/modern/assets/games/pufflescape";
export const libraries = {};
export const config = { locale: {}, levels: [], acts: [] };

const CLASS_PREFIX = "com.clubpenguin.games.collisioncourse.";
const BACKUP_FONTS = { BurbankSmallBold: "cpBurbankSmallBold" };

function getFontFamily(font) {
    const fonts = [font, BACKUP_FONTS[font]].filter((name) => name != null);

    return fonts.map((name) => ASSET_KEY + name).join(", ");
}

export function addLibrary(name, data) {
    for(const clip of Object.values(data.clips)) {
        clip.frameStates = clip.states.flatMap(([count, entries]) => Array(count).fill(entries));
    }

    for(const text of Object.values(data.texts)) {
        text.font = getFontFamily(text.font);
    }

    const symbols = {};
    const classNames = {};
    for(const [className, key] of Object.entries(data.symbols)) {
        const shortName = className.replace(CLASS_PREFIX, "");
        symbols[shortName] = String(key);
        classNames[key] = shortName;
    }

    libraries[name] = { ...data, texts: { dynamic: data.texts }, symbols: symbols, classNames: classNames, atlasKey: ASSET_KEY + data.atlas };
}

export function setConfig({ locale, acts }) {
    config.locale = locale;
    config.acts = acts;
    config.levels = acts.flatMap((act) => act.levels);
}

export function localize(key) {
    return config.locale[key] ?? key;
}
