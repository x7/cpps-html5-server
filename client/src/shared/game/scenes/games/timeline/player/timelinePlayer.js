import { ButtonNode } from "./buttonNode.js";
import { TextNode } from "./textNode.js";
import { TimelineClip } from "./timelineClip.js";

const MAX_ACTIONS = 5000;

export function createRoot(scene, layer) {
    const root = new TimelineClip(scene, null, "root");
    root.vars = scene.gameState;
    root.holder.setScale(2);
    layer.add(root.holder);

    return root;
}

function getChildClips(clip) {
    return clip.children.filter((child) => child instanceof TimelineClip);
}

function advanceClips(clip, tick) {
    if(clip.removed || clip.bornTick === tick) {
        return;
    }

    clip.advance();
    for(const child of getChildClips(clip)) {
        advanceClips(child, tick);
    }
}

function runEnterFrames(clip) {
    if(clip.removed) {
        return;
    }

    clip.onEnterFrame?.(clip);
    for(const child of getChildClips(clip)) {
        runEnterFrames(child);
    }
}

function refreshTexts(clip) {
    for(const child of clip.children) {
        if(child instanceof TextNode) {
            child.refreshVariable();
        }

        if(child instanceof TimelineClip) {
            refreshTexts(child);
        }
    }
}

function findFrameScript(scene, clip, frame) {
    const { frameScripts } = scene.timeline;
    const script = frameScripts[`${clip.key}:${frame}`];
    if(script == null && frame === clip.totalFrames) {
        return frameScripts[`${clip.key}:end`];
    }

    return script;
}

function runFrameScript(scene, clip, frame) {
    const { stops, plays, jumps } = clip.definition;
    if(stops?.includes(frame)) {
        clip.stop();
    }

    if(plays?.includes(frame)) {
        clip.play();
    }

    findFrameScript(scene, clip, frame)?.(clip, scene.gameState);
    if(jumps?.[frame] != null) {
        clip.gotoAndPlay(jumps[frame]);
    }
}

export function runActions(scene) {
    const queue = scene.gameState.actionQueue;
    for(let count = 0; queue.length > 0 && count < MAX_ACTIONS; count++) {
        const [clip, frame] = queue.shift();
        if(!clip.removed) {
            runFrameScript(scene, clip, frame);
        }
    }
}

export function tickTimeline(scene) {
    const game = scene.gameState;
    game.tickCount++;
    advanceClips(game.root, game.tickCount);
    runActions(scene);
    runEnterFrames(game.root);
    runActions(scene);
    refreshTexts(game.root);
}

export function findButton(root, key) {
    return root.children.find((child) => child instanceof ButtonNode && child.key === key && child.isShown());
}
