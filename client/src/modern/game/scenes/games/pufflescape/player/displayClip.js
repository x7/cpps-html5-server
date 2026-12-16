import { mergeBounds } from "../../../../../../shared/game/scenes/games/timeline/player/timelineMath.js";
import { getBoundsInParent } from "../../../../../../shared/game/scenes/games/timeline/player/clipContainer.js";
import { TimelineClip } from "../../../../../../shared/game/scenes/games/timeline/player/timelineClip.js";
import { playSound } from "../pufflescapeEffects.js";
import { ClipDrawing } from "./clipDrawing.js";
import { runActions } from "./displayPlayer.js";

export class DisplayClip extends TimelineClip {
    constructor(scene, parent, key, data) {
        super(scene, parent, key, data);
        this.drawing = null;
        this.maskUses = 0;
        this.clipMask = null;
        this.mouseEnabled = true;
        this.mouseChildren = true;
        this.buttonMode = false;
        this.listeners = {};
        this.frameScripts = {};
        scene.timeline.clipSetups[this.data.classNames[key]]?.(this);
    }

    setMatrix([a, b, c, d, x, y]) {
        this.transform = {
            x: x,
            y: y,
            scaleX: Math.hypot(a, b),
            scaleY: Math.hypot(c, d),
            rotationX: Math.atan2(b, a),
            rotationY: Math.atan2(-c, d)
        };
        this.applyTransform();
    }

    get width() {
        const bounds = getBoundsInParent(this);

        return bounds == null ? 0 : bounds.right - bounds.left;
    }

    get height() {
        const bounds = getBoundsInParent(this);

        return bounds == null ? 0 : bounds.bottom - bounds.top;
    }

    get alpha() {
        return this.opacity;
    }

    set alpha(value) {
        this.opacity = value;
        this.holder.setAlpha(this.opacity * this.colorAlpha);
    }

    get currentLabel() {
        const passed = Object.entries(this.definition.labels).filter(([, frame]) => frame <= this.currentFrame);

        return passed.sort((first, second) => first[1] - second[1]).at(-1)?.[0] ?? null;
    }

    get graphics() {
        if(this.drawing == null) {
            this.drawing = new ClipDrawing(this.scene, this);
            this.orderChanged = true;
            this.rebuildOrder();
        }

        return this.drawing;
    }

    goto(target) {
        const { currentFrame } = this;
        super.goto(target);
        if(this.currentFrame !== currentFrame) {
            runActions(this.scene);
        }
    }

    showFrame(frame) {
        if(frame === this.currentFrame) {
            return;
        }

        super.showFrame(frame);
        for(const sound of this.definition.sounds?.[frame] ?? []) {
            playSound(this.scene.gameState, "s" + sound);
        }
    }

    addFrameScript(frame, script) {
        this.frameScripts[frame] = script;
    }

    get childClips() {
        return this.children.filter((child) => child instanceof DisplayClip);
    }

    getPart(name) {
        return this.children.find((child) => child.name === name) ?? null;
    }

    addChild(node) {
        const isAbove = (child) => !child.dynamic && child.depth > node.depth;
        const above = this.children.findIndex(isAbove);
        const index = above === -1 ? this.children.findLastIndex((child) => !child.dynamic) + 1 : above;
        this.children.splice(index, 0, node);
        this.orderChanged = true;
    }

    attachClip(clip, index = this.children.length) {
        clip.parent?.detachClip(clip);
        clip.parent = this;
        clip.dynamic = true;
        this.children.splice(Math.min(index, this.children.length), 0, clip);
        this.orderChanged = true;
        this.rebuildOrder();
        clip.refreshColor();
    }

    detachClip(clip) {
        if(!this.children.includes(clip)) {
            return;
        }

        this.children = this.children.filter((child) => child !== clip);
        clip.parent = null;
        this.inner.remove(clip.holder);
        clip.holder.removeFromDisplayList();
        this.orderChanged = true;
        this.rebuildOrder();
    }

    detach() {
        this.parent?.detachClip(this);
    }

    swapClips(first, second) {
        const firstIndex = this.children.indexOf(first);
        const secondIndex = this.children.indexOf(second);
        if(firstIndex === -1 || secondIndex === -1) {
            return;
        }

        this.children[firstIndex] = second;
        this.children[secondIndex] = first;
        this.orderChanged = true;
        this.rebuildOrder();
    }

    contains(node) {
        return node != null && (node === this || this.contains(node.parent));
    }

    rebuildOrder() {
        if(!this.orderChanged) {
            return;
        }

        this.orderChanged = false;
        this.inner.removeAll(false);
        if(this.drawing != null) {
            this.inner.add(this.drawing.holder);
        }

        let mask = null;
        for(const child of this.children) {
            if(child.clipDepth != null && !child.dynamic) {
                mask = child;
                this.startMaskGroup(mask);
                continue;
            }

            this.placeHolder(child, mask);
        }
    }

    placeHolder(child, mask) {
        if(mask != null && !child.dynamic && child.depth <= mask.clipDepth) {
            mask.maskGroup.add(child.holder);
            return;
        }

        if(child.maskUses > 0) {
            child.holder.removeFromDisplayList();
            child.holder.parentContainer = this.inner;

            return;
        }

        this.inner.add(child.holder);
    }

    setMask(mask) {
        this.holder.filters?.external.clear();
        this.clipMask?.changeMaskUses(-1);
        this.clipMask = mask;
        if(mask == null) {
            return;
        }

        mask.changeMaskUses(1);
        this.holder.enableFilters();
        this.holder.filters.external.addMask(mask.holder, false, this.scene.cameras.main, "world");
    }

    changeMaskUses(amount) {
        this.maskUses += amount;
        if(this.parent != null) {
            this.parent.orderChanged = true;
            this.parent.rebuildOrder();
        }
    }

    getLocalBounds() {
        const bounds = this.children.filter((child) => child.clipDepth == null).map(getBoundsInParent);

        return bounds.reduce(mergeBounds, this.drawing?.getLocalBounds() ?? null);
    }

    on(type, listener) {
        this.listeners[type] ??= [];
        this.listeners[type].push(listener);
    }

    off(type) {
        this.listeners[type] = [];
    }

    emit(type, target) {
        for(const listener of [...(this.listeners[type] ?? [])]) {
            listener(target);
        }

        this.parent?.emit(type, target);
    }
}
