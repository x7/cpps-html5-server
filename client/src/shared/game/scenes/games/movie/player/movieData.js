import { IDENTITY } from "./matrix.js";

export const DYNAMIC_DEPTH = 16384;

export const current = {
    ui: null,
    movie: null,
    assetKey: "",
    options: {}
};

const PLACEMENT_FIELDS = ["c", "m", "cx", "r", "n", "cd", "b", "gl"];
const EMPTY_TIMELINE = { states: [new Map()], total: 1, labels: {}, sounds: {}, stops: new Set() };

export const alphaMaps = new Map();
const movieTimelines = new WeakMap();
let nextPlaceId = 1;

export function useMovie(ui, movie, assetKey, options = {}) {
    current.ui = ui;
    current.assetKey = assetKey;
    current.options = options;
    if(current.movie === movie) {
        return;
    }

    current.movie = movie;
    alphaMaps.clear();
}

// for movies that share the screen with another movie
export function runWithMovie(scene, action) {
    const { ui, movie, assetKey, options } = current;
    useMovie(scene.ui, scene.cache.json.get(scene.assetKey + "movie"), scene.assetKey, scene.movieOptions);
    action();
    useMovie(ui, movie, assetKey, options);
}

export function getGroupKey(group = "") {
    return current.assetKey + group;
}

export function getLocaleText(textId, upperCase) {
    const text = current.ui.strings[textId] ?? "";

    return upperCase ? text.toUpperCase() : text;
}

export function getTimeline(spriteKey) {
    if(spriteKey == null) {
        return EMPTY_TIMELINE;
    }

    const timelines = getMovieTimelines(current.movie);
    if(!timelines.has(spriteKey)) {
        timelines.set(spriteKey, buildTimeline(current.movie.sprites[spriteKey]));
    }

    return timelines.get(spriteKey);
}

function getMovieTimelines(movie) {
    if(!movieTimelines.has(movie)) {
        movieTimelines.set(movie, new Map());
    }

    return movieTimelines.get(movie);
}

function buildTimeline(sprite) {
    const states = [];
    let state = new Map();
    for(let i = 0; i < sprite.frames.length; i++) {
        state = new Map(state);
        for(const placement of sprite.frames[i]) {
            applyPlacement(state, placement, i + 1);
        }

        states.push(state);
    }

    if(states.length === 0) {
        states.push(state);
    }

    return {
        states: states,
        total: states.length,
        labels: sprite.labels ?? {},
        sounds: sprite.sounds ?? {},
        stops: new Set(sprite.stops ?? [])
    };
}

function applyPlacement(state, placement, frame) {
    if(placement.rm) {
        state.delete(placement.d);
        return;
    }

    const existing = placement.mv ? state.get(placement.d) : null;
    const fields = pickFields(placement);
    if(existing != null && (placement.c == null || placement.c === existing.c)) {
        state.set(placement.d, { ...existing, ...fields });
        return;
    }

    const base = existing ?? { m: IDENTITY, cx: null, r: 0 };
    state.set(placement.d, { ...base, ...fields, pid: nextPlaceId++, pf: frame });
}

function pickFields(placement) {
    const fields = {};
    for(const field of PLACEMENT_FIELDS) {
        if(placement[field] != null) {
            fields[field] = placement[field];
        }
    }

    return fields;
}

export function findLabel(spriteKey, label) {
    const { labels } = getTimeline(spriteKey);
    if(labels[label] != null || current.options.exactLabels) {
        return labels[label] ?? null;
    }

    const name = Object.keys(labels).find((key) => key.toLowerCase() === label.toLowerCase());

    return labels[name] ?? null;
}

export function hasFrame(clip, frame) {
    return typeof frame === "string" ? findLabel(clip.sprite, frame) != null : frame >= 1;
}

export function getKind(key) {
    const { sprites, texts, buttons } = current.movie;
    if(key == null || sprites[key] != null) {
        return "sprite";
    }

    if(texts[key] != null) {
        return "text";
    }

    return buttons[key] != null ? "button" : "leaf";
}

export function getLibrary(key, parent) {
    for(const [prefix, library] of Object.entries(current.movie.libraries ?? {})) {
        if(library.root === key) {
            return prefix;
        }
    }

    if(key == null) {
        return parent?.library ?? "";
    }

    return /^[A-Z]*/.exec(key)[0];
}

export function findExport(library, exportName) {
    const { exports } = current.movie.libraries[library];
    const name = exports[exportName] != null ? exportName : Object.keys(exports).find((key) => key.toLowerCase() === exportName.toLowerCase());

    return exports[name] ?? null;
}
