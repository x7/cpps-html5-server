export const ASSET_PATH = "/shared/assets/games/dancecontest";
export const ASSET_KEY = "dancecontest_";
export const ATLAS_KEY = ASSET_KEY + "atlas";

export let danceData = null;

export function setData(data) {
    for(const key in data.clips) {
        const clip = data.clips[key];
        clip.frameStates = clip.states.flatMap(([count, indices]) => Array(count).fill(indices));
    }

    danceData = data;
}
