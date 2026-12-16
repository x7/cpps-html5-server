import { playMusic } from "../timeline/timelineGameHelper.js";

const ERROR_SCENE = "ErrorScene";
const MUSIC_CLIPS = 7;
const MUSIC_VOLUME = 0.5;

export function getTimer() {
    return Math.round(performance.now());
}

export function startMusic(scene, isFirst) {
    const clip = isFirst ? 1 : Math.floor(Math.random() * MUSIC_CLIPS) + 1;
    const music = playMusic(scene, `musicclip${clip}`, MUSIC_VOLUME, false);
    music.once("complete", () => {
        if(scene.gameState.music === music) {
            startMusic(scene, false);
        }
    });
}

export function showMultiplayerUnavailable(scene) {
    scene.showFeatureNotAdded();
    const errorScene = scene.sceneManager.get(ERROR_SCENE);
    if(errorScene == null) {
        return;
    }

    scene.sceneManager.sendToTop(ERROR_SCENE);
    scene.input.enabled = false;
    errorScene.events.once("shutdown", () => {
        scene.input.enabled = true;
    });
}
