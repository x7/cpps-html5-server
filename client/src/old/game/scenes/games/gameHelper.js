import { TrackMusic } from '../../../../shared/game/music/trackPlayer.js';
import { hideInputs, showInputs } from '../inputHelper.js';

export function hideRoom(scene) {
    scene.pausedSounds = [...scene.sound.getAllPlaying(), ...getPlayingMixes(scene)];
    for(const sound of scene.pausedSounds) {
        sound.pause();
    }

    scene.hiddenScenes = [];
    for(const otherScene of scene.scene.manager.getScenes(true)) {
        if(otherScene === scene || !otherScene.sys.settings.visible) {
            continue;
        }

        otherScene.sys.setVisible(false);
        otherScene.input.enabled = false;
        scene.hiddenScenes.push(otherScene);
    }

    hideInputs(scene.game);
}

function getPlayingMixes(scene) {
    const music = scene.scene.manager.getScenes(true).map((otherScene) => otherScene.music);

    return music.filter((mix) => mix instanceof TrackMusic && mix.isPlaying);
}

export function showRoom(scene) {
    for(const sound of scene.pausedSounds) {
        if(!sound.pendingRemove) {
            sound.resume();
        }
    }

    for(const hiddenScene of scene.hiddenScenes) {
        hiddenScene.sys.setVisible(true);
        hiddenScene.input.enabled = true;
    }

    showInputs(scene.game);
}

let minigames = null;

export function setMinigameFlow(flow) {
    minigames = flow;
}

export function startMinigame(scene) {
    hideRoom(scene);
    minigames.start(scene);
}

export function leaveMinigame(scene, exitRoom = null) {
    minigames.leave(scene, exitRoom);
}

export function endMinigame(scene, score, exitRoom = null, exitSpot = []) {
    minigames.end(scene, score, exitRoom, exitSpot);
}

export function loadProgress(scene) {
    return minigames.loadProgress(scene);
}

export function saveProgress(scene, progress) {
    minigames.saveProgress(scene, progress);
}
