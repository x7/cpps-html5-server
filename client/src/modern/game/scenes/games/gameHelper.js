export function pauseRoomMusic(scene) {
    scene.pausedRoomMusic = Array.from(scene.audioManager.musicPlaying.keys());
    for(const key of scene.pausedRoomMusic) {
        scene.audioManager.pause(key);
    }
}

export function resumeRoomMusic(scene) {
    for(const key of scene.pausedRoomMusic) {
        scene.audioManager.resume(key);
    }
}

export function hideRoom(scene) {
    pauseRoomMusic(scene);
    scene.hiddenScenes = [];
    for(const otherScene of scene.scene.manager.getScenes(true)) {
        if(otherScene === scene || !otherScene.sys.settings.visible) {
            continue;
        }

        otherScene.sys.setVisible(false);
        scene.hiddenScenes.push(otherScene);
    }

    scene.game.domContainer.style.display = "none";
}

export function showRoom(scene) {
    resumeRoomMusic(scene);
    for(const hiddenScene of scene.hiddenScenes) {
        hiddenScene.sys.setVisible(true);
    }

    scene.game.domContainer.style.display = "";
}

let minigames = null;

export function setMinigameFlow(flow) {
    minigames = flow;
}

export function startMinigame(scene) {
    hideRoom(scene);
    minigames.start(scene);
}

export function leaveMinigame(scene) {
    minigames.leave(scene);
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
