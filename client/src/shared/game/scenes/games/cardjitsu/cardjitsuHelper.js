import { ASSET_KEY, ASSET_PATH, ATLAS_NAME, isGroupMerged, mergeGroup, uiData } from "./cardjitsuData.js";

// sounds

export function soundKey(name) {
    return ASSET_KEY + name;
}

export function playSound(scene, name, loop = false) {
    const key = soundKey(name);
    if(!scene.cache.audio.exists(key) || scene.closed) {
        return null;
    }

    const instance = scene.sound.add(key, { loop: loop });
    instance.once("complete", () => {
        instance.destroy();
    });
    instance.play();

    return instance;
}

export function stopAllSounds(scene) {
    const ours = scene.sound.getAllPlaying().filter((sound) => sound.key.startsWith(ASSET_KEY));
    for(const sound of ours) {
        sound.stop();
        sound.destroy();
    }
}

// atlas groups

export function groupKey(group) {
    return ASSET_KEY + group;
}

export function isGroupLoaded(scene, group) {
    return scene.textures.exists(groupKey(group));
}

export function queueGroup(scene, group, ui = uiData) {
    if(isGroupLoaded(scene, group)) {
        return;
    }

    scene.load.multiatlas(groupKey(group), `${ASSET_PATH}/atlas/${ATLAS_NAME}-${group}.json`, `${ASSET_PATH}/atlas/`);
    for(const [name, file] of Object.entries(ui.groupSounds[group] ?? {})) {
        if(!scene.cache.audio.exists(soundKey(name))) {
            scene.load.audio(soundKey(name), `${ASSET_PATH}/snd/${file}`);
        }
    }
}

function dataKey(group) {
    return ASSET_KEY + "data_" + group;
}

function isGroupReady(scene, group) {
    return isGroupLoaded(scene, group) && isGroupMerged(group);
}

export function loadGroups(scene, groups, callback) {
    const missing = [...new Set(groups)].filter((group) => !isGroupReady(scene, group));
    if(missing.length === 0) {
        callback();
        return;
    }

    for(const group of missing) {
        queueGroup(scene, group);
        if(!isGroupMerged(group)) {
            scene.load.json(dataKey(group), `${ASSET_PATH}/data/groups/${group}.json`);
        }
    }

    scene.load.once("complete", () => {
        for(const group of missing) {
            const data = scene.cache.json.get(dataKey(group));
            if(data != null) {
                mergeGroup(group, data);
                scene.cache.json.remove(dataKey(group));
            }
        }

        if(!scene.closed) {
            callback();
        }
    });
    scene.load.start();
}

export function releaseGroupSounds(scene, group) {
    for(const name of Object.keys(uiData.groupSounds[group] ?? {})) {
        scene.cache.audio.remove(soundKey(name));
    }
}
