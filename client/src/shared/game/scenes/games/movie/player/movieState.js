export const DYNAMIC_DEPTH = 16384;

export const current = {
    ui: null,
    movie: null,
    assetKey: "",
    options: {}
};

export const timelines = new Map();
export const alphaMaps = new Map();

export function useMovie(ui, movie, assetKey, options = {}) {
    current.ui = ui;
    current.assetKey = assetKey;
    current.options = options;
    if(current.movie === movie) {
        return;
    }

    current.movie = movie;
    timelines.clear();
    alphaMaps.clear();
}

export function getGroupKey(group = "") {
    return current.assetKey + group;
}

export function getLocaleText(textId, upperCase) {
    const text = current.ui.strings[textId] ?? "";

    return upperCase ? text.toUpperCase() : text;
}
