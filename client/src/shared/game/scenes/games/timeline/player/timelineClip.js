import { ArtNode } from "./artNode.js";
import { ButtonNode } from "./buttonNode.js";
import { ClipContainer } from "./clipContainer.js";
import { TextNode } from "./textNode.js";
import { solidColor } from "./timelineMath.js";

const TIMELINE_DEPTH = -16384;
const EMPTY_CLIP = { frames: 1, labels: {}, entries: [], frameStates: [[]] };

function buildNode(scene, parent, reference, extra) {
    if(typeof reference === "number") {
        const ClipClass = parent instanceof TimelineClip ? parent.constructor : TimelineClip;

        return new ClipClass(scene, parent, String(reference));
    }

    if(reference.startsWith("b")) {
        return new ButtonNode(scene, parent, reference.slice(1), createNode);
    }

    if(reference.startsWith("m")) {
        return new ArtNode(scene, parent, `${reference}_${extra.r ?? 0}`);
    }

    if(parent.data.texts.dynamic[reference] != null) {
        return new TextNode(scene, parent, reference);
    }

    return new ArtNode(scene, parent, reference);
}

function createNode(scene, parent, [depth, reference, placeKey, matrix, extra = {}]) {
    const node = buildNode(scene, parent, reference, extra);
    node.reference = reference;
    node.depth = depth;
    node.sortDepth = TIMELINE_DEPTH + depth;
    node.placeKey = placeKey;
    node.name = extra.n ?? null;
    node.clipDepth = extra.k ?? null;
    node.setMatrix(matrix);
    node.setColor(extra.b === 1 ? solidColor(scene.gameState.bodyColor, extra.c?.[3]) : extra.c);
    node.setBlur(extra.f ?? null);

    return node;
}

export class TimelineClip extends ClipContainer {
    constructor(scene, parent, key, data) {
        super(scene, parent, key, data);
        this.definition = this.data.clips[key] ?? EMPTY_CLIP;
        this.currentFrame = 0;
        this.playing = true;
        this.vars = {};
        this.onEnterFrame = null;
        this.bornTick = scene.gameState.tickCount;
        this.takesMouse = scene.timeline.mouseClips?.includes(key);
        this.showFrame(1);
    }

    get totalFrames() {
        return this.definition.frames;
    }

    gotoAndStop(target) {
        this.playing = false;
        this.goto(target);
    }

    gotoAndPlay(target) {
        this.playing = true;
        this.goto(target);
    }

    goto(target) {
        const number = target === "" ? NaN : Number(target);
        const frame = Number.isNaN(number) ? this.definition.labels[target] : Math.max(1, Math.min(this.totalFrames, Math.floor(number)));
        if(frame != null && !this.removed) {
            this.showFrame(frame);
        }
    }

    play() {
        this.playing = true;
    }

    stop() {
        this.playing = false;
    }

    nextFrame() {
        this.gotoAndStop(this.currentFrame + 1);
    }

    prevFrame() {
        this.gotoAndStop(this.currentFrame - 1);
    }

    advance() {
        if(this.playing && this.totalFrames > 1) {
            this.showFrame(this.currentFrame % this.totalFrames + 1);
        }
    }

    showFrame(frame) {
        if(frame === this.currentFrame) {
            return;
        }

        this.currentFrame = frame;
        this.scene.gameState.actionQueue.push([this, frame]);

        const entries = new Map(this.definition.frameStates[frame - 1].map((index) => {
            const entry = this.definition.entries[index];

            return [entry[0], entry];
        }));
        for(const child of this.children.filter((node) => !node.dynamic)) {
            const entry = entries.get(child.depth);
            if(entry == null || entry[1] !== child.reference || entry[2] !== child.placeKey) {
                this.removeChild(child);
            }
        }

        for(const entry of entries.values()) {
            this.placeEntry(entry);
        }

        this.rebuildOrder();
    }

    getPlacedChild(depth) {
        return this.children.find((child) => !child.dynamic && child.depth === depth);
    }

    placeEntry(entry) {
        const [depth, reference, , matrix, extra = {}] = entry;
        const child = this.getPlacedChild(depth);
        if(child == null) {
            this.addChild(createNode(this.scene, this, entry));
            return;
        }

        if(!child.locked) {
            child.setMatrix(matrix);
        }

        if(extra.b !== 1 && !child.colorLocked) {
            child.setColor(extra.c);
        }

        child.setBlur(extra.f ?? null);
        if(child instanceof ArtNode && extra.r != null) {
            child.setKey(`${reference}_${extra.r}`);
        }
    }
}
