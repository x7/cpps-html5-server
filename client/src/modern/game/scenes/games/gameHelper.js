export function hideRoom(scene) {
    scene.pausedRoomMusic = Array.from(scene.audioManager.musicPlaying.keys());
    for(const key of scene.pausedRoomMusic) {
        scene.audioManager.pause(key);
    }

    scene.hiddenScenes = [];
    for(const otherScene of scene.scene.manager.getScenes(true)) {
        if(otherScene === scene || !otherScene.sys.settings.visible) {
            continue;
        }

        otherScene.sys.setVisible(false);
        scene.hiddenScenes.push(otherScene);
    }
}

export function showRoom(scene) {
    for(const key of scene.pausedRoomMusic) {
        scene.audioManager.resume(key);
    }

    for(const hiddenScene of scene.hiddenScenes) {
        hiddenScene.sys.setVisible(true);
    }
}
