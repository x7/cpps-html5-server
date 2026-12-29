const BUTTONS = [
    "closeButtonBackground", "buttonBackground", "BTNplay", "BTNpause", "buttonCircleGray", "scroll button right", "Main menu scroll right", "Delete Mix Scroller",
    "RecordBarRecordButton", "Record Bar Stop", "Record Bar Mute"
];

export const MIX_MOVIE = {
    assetKey: "mixmaster",
    assetPath: "assets/games/mixmaster",
    options: { masksText: true, masksHits: true }
};

export function getMixLibraries(scene) {
    return Object.values(scene.cache.json.get(`${MIX_MOVIE.assetKey}movie`).libraries);
}

export function prepareMixScripts(scene, { frames }, onReady) {
    for(const { root, exports } of getMixLibraries(scene)) {
        frames[`${root}:1`] = () => {};
        for(const name of BUTTONS.filter((button) => exports[button] != null)) {
            frames[`${exports[name]}:1`] = setupButton;
        }

        if(exports.SongChooser_mc != null) {
            frames[`${exports.SongChooser_mc}:1`] = onReady;
        }
    }
}

function setupButton(clip) {
    clip.stop();
    clip.onRollOver = () => clip.gotoAndStop("rollover");
    clip.onPress = () => clip.gotoAndStop("press");
    clip.onRollOut = () => clip.gotoAndStop("default");
    clip.onReleaseOutside = () => clip.gotoAndStop("default");
}

// the text fields are named after their texts

export function fillTexts(clip, strings) {
    for(const child of clip.children) {
        if(child.kind === "text" && strings[child.name] != null) {
            child.setText(strings[child.name]);
        }
    }
}

export function listenTo(clip, name, callback) {
    const button = clip.child(name);
    if(button != null) {
        button.onRelease = callback;
    }
}
