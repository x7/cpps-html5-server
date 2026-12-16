import { DisplayClip } from "./displayClip.js";

const MAX_ACTIONS = 5000;

export function createStage(scene, layer) {
    const stage = new DisplayClip(scene, null, "empty");
    stage.holder.setScale(2);
    layer.add(stage.holder);

    return stage;
}

function advanceClips(clip, tick) {
    if(clip.bornTick !== tick) {
        clip.advance();
    }

    for(const child of clip.childClips) {
        if(!child.removed) {
            advanceClips(child, tick);
        }
    }
}

function runEnterFrames(clip) {
    clip.onEnterFrame?.();
    for(const child of clip.childClips) {
        if(child.parent === clip) {
            runEnterFrames(child);
        }
    }
}

function runFrameScript(clip, frame) {
    const script = clip.frameScripts?.[frame];
    if(script != null) {
        script();
        return;
    }

    const { stops, removes } = clip.definition;
    if(stops?.includes(frame)) {
        clip.stop();
    }

    if(removes?.includes(frame)) {
        clip.detach();
    }
}

export function runActions(scene) {
    const queue = scene.gameState.actionQueue;
    for(let count = 0; queue.length > 0 && count < MAX_ACTIONS; count++) {
        const [clip, frame] = queue.shift();
        if(!clip.removed && clip.currentFrame === frame) {
            runFrameScript(clip, frame);
        }
    }
}

export function tickDisplay(scene) {
    const game = scene.gameState;
    game.tickCount++;
    advanceClips(game.main, game.tickCount);
    runEnterFrames(game.main);
    runActions(scene);
}
