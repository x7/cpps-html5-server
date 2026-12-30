import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { TimelineClip } from "../../../../../../shared/game/scenes/games/timeline/player/timelineClip";
import { tickTimeline } from "../../../../../../shared/game/scenes/games/timeline/player/timelinePlayer";

const REACTIONS_PATH = "assets/puffles/care/reactions";
const PUPPET = "puppet";
const CELEBRATION = "HundredPercent";
const CELEBRATION_SOUND = "carereaction_celebration";

class PuffleClip extends TimelineClip {
    addChild(node) {
        super.addChild(node);
        dressPart(node, this.data.look?.[node.name]);
    }
}

function dressPart(node, look) {
    if(look == null) {
        return;
    }

    if(typeof look === "boolean") {
        node.visible = look;
        return;
    }

    node.setTint(look);
}

function getReactionKey(name) {
    return `carereaction_${name}`;
}

export function preloadReactions(scene) {
    scene.assetManager.load({
        scene,
        type: ASSET_TYPES.AUDIO,
        name: CELEBRATION_SOUND,
        paths: [`${REACTIONS_PATH}/celebration.mp3`]
    });

    for(const name of [scene.artColour, PUPPET]) {
        const key = getReactionKey(name);
        scene.assetManager.load({
            scene,
            type: ASSET_TYPES.MULTIATLAS,
            name: key,
            paths: [`${REACTIONS_PATH}/${name}.json`]
        });

        scene.assetManager.load({
            scene,
            type: ASSET_TYPES.JSON,
            name: `${key}_data`,
            paths: [`${REACTIONS_PATH}/${name}Data.json`]
        });
    }
}

export function setupReactions(scene) {
    scene.timeline = { frameScripts: {} };
    scene.gameState = { root: null, tickCount: 0, actionQueue: [] };
    scene.careReactions = [scene.artColour, PUPPET].map((name) => getReactionData(scene, name));
}

function getReactionData(scene, name) {
    const key = getReactionKey(name);
    const data = scene.cache.json.get(`${key}_data`);
    for(const clip of Object.values(data.clips)) {
        clip.frameStates ??= clip.states.flatMap(([count, entries]) => Array(count).fill(entries));
    }

    return { ...data, atlasKey: key, look: data.looks?.[scene.artColour] };
}

function findReaction(scene, name) {
    const { artColour, careReactions } = scene;

    return careReactions.find((data) => data.reactions[artColour]?.[name] != null);
}

export function hasReaction(scene, name) {
    return findReaction(scene, name) != null;
}

export function createReaction(scene, name, artScale) {
    const data = findReaction(scene, name);
    const [clip, firstFrame, lastFrame, x, y] = data.reactions[scene.artColour][name];
    const root = new PuffleClip(scene, null, String(clip), data);
    root.setMatrix([artScale, 0, 0, artScale, x * artScale, y * artScale]);
    root.gotoAndPlay(firstFrame);
    scene.gameState.root = root;
    scene.carePuffle.holder.add(root.holder);
    if(name === CELEBRATION) {
        playCelebration(scene);
    }

    return { root, lastFrame, wearsHat: data.look != null };
}

function playCelebration(scene) {
    const sound = scene.sound.add(CELEBRATION_SOUND);
    sound.once("complete", () => sound.destroy());
    scene.events.once("shutdown", () => sound.destroy());
    sound.play();
}

export function playReactionFrame(scene, { root, lastFrame }) {
    tickTimeline(scene);

    return root.currentFrame >= lastFrame;
}
