const PATH_OPEN_START = 39;
const PATH_OPEN_END = 106;

const PATH_SOUNDS = {
    "0002": "dojohide_sound_268",
    "0004": "dojohide_sound_273",
    "0008": "dojohide_sound_273",
    "0014": "dojohide_sound_282",
    "0017": "dojohide_sound_288",
    "0028": "dojohide_sound_344",
    "0108": "dojohide_sound_344",
    "0120": "dojohide_sound_282",
    "0123": "dojohide_sound_273",
    "0124": "dojohide_sound_288",
    "0125": "dojohide_sound_273"
};

export function isPathOpen(path) {
    if(!path.anims.isPlaying) {
        return false;
    }

    const frame = Number(path.anims.currentFrame.textureFrame.slice(-4));

    return frame >= PATH_OPEN_START && frame <= PATH_OPEN_END;
}

export function playPathSounds(scene, path) {
    const onFrame = (animation, frame) => {
        const key = PATH_SOUNDS[frame.textureFrame.slice(-4)];
        if(key == null) {
            return;
        }

        scene.playSound(key);
    };

    path.on("animationstart", onFrame);
    path.on("animationupdate", onFrame);
}
