import { playMusicClips } from "../movie/movieGameHelper.js";

export function startMusic(scene) {
    const { clips, volume } = scene.ui.music;
    playMusicClips(scene, clips, volume, () => Math.floor(Math.random() * clips.length));
}
