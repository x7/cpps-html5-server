// every loaded swf library (Main, locale_en, one per level) by name
export const ASSET_KEY = "pufflescape_";
export const ASSET_PATH = "/modern/assets/games/pufflescape";
export const libraries = {};
export const config = { locale: {}, acts: [] };

export function addLibrary(name, data) {
    for(const key in data.clips) {
        const clip = data.clips[key];
        clip.frameStates = clip.states.flatMap(([count, indices]) => Array(count).fill(indices));
    }

    data.classNames = {};
    for(const cls in data.symbols) {
        data.classNames[String(data.symbols[cls])] = cls;
    }

    data.atlas = ASSET_KEY + data.atlas;
    libraries[name] = data;
}

export function setConfig(data) {
    config.locale = data.locale;
    config.acts = data.acts;
}

export function localize(key) {
    return config.locale[key] ?? key;
}
