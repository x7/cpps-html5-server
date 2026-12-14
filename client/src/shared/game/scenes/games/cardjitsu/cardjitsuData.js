export const ASSET_KEY = "cardjitsu_";
export const ASSET_PATH = "/shared/assets/games/cardjitsu";
export const ATLAS_NAME = "cardjitsu";

export let uiData = null;
export let movieData = null;

export function setData(ui, movie) {
    uiData = ui;
    movieData = movie;
}

const MERGED_KINDS = ["sprites", "buttons", "texts", "bounds", "grids", "pieces"];
const mergedGroups = new Set(["common"]);

export function isGroupMerged(group) {
    return mergedGroups.has(group);
}

export function mergeGroup(group, data) {
    if(mergedGroups.has(group)) {
        return;
    }

    for(const kind of MERGED_KINDS) {
        Object.assign(movieData[kind], data[kind]);
    }

    movieData.rects.push(...data.rects);
    movieData.rectSet = null;
    mergedGroups.add(group);
}
