export function useReadableNames(scripts, names = {}) {
    const { sprites = {}, clips = {}, buttons = {} } = names;

    return {
        ...scripts,
        frames: renameKeys(scripts.frames, (key) => getFrameKeys(key, sprites)),
        clipEvents: renameKeys(scripts.clipEvents, (name) => [clips[name] ?? name].flat()),
        buttons: renameKeys(scripts.buttons, (name) => [buttons[name] ?? name].flat())
    };
}

function getFrameKeys(key, sprites) {
    const [name, frame] = key.split(":");
    const spriteIds = [sprites[name] ?? name].flat();

    return spriteIds.map((id) => `${id}:${frame}`);
}

function renameKeys(scripts, getKeys) {
    const renamed = {};
    for(const [name, script] of Object.entries(scripts ?? {})) {
        for(const key of getKeys(name)) {
            renamed[key] = script;
        }
    }

    return renamed;
}
