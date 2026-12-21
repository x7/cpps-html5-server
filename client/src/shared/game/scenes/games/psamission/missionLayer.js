import { createAnimation, getAnimation } from "../../../../animations/animations.js";

export class MissionLayer {
    constructor(scene, key, container) {
        this.scene = scene;
        this.game = scene.missionGame;
        this.key = key;
        this.textureKey = scene.assetKey + key;
        this.container = container;
        this.add = {
            image: (x, y, frame) => this.place(scene.add.image(x, y, this.textureKey, frame)),
            sprite: (x, y, frame) => this.place(scene.add.sprite(x, y, this.textureKey, frame))
        };
    }

    addText(x, y, text, { font, size, color = "#000000", align = "left", width = 0, wrap = false, lineSpacing = 0 }) {
        const style = {
            fontFamily: this.scene.font(font),
            fontSize: `${size}px`,
            color: color,
            align: align,
            fixedWidth: width,
            lineSpacing: lineSpacing,
            wordWrap: { width: wrap ? width - 8 : null, useAdvancedWrap: true }
        };

        return this.place(this.scene.add.text(x, y, text, style));
    }

    addZone(x, y, width, height, useHandCursor = true) {
        const zone = this.place(this.scene.add.zone(x, y, width, height));
        zone.setInteractive({ useHandCursor: useHandCursor });

        return zone;
    }

    place(object) {
        object.setOrigin(0, 0);
        (this.target ?? this.container).add(object);

        return object;
    }

    addContainer(x, y, parent = this.container) {
        const container = this.scene.add.container(x, y);
        parent.add(container);

        return container;
    }

    addHitArea(x, y, frame, useHandCursor = true) {
        const hit = this.add.image(x, y, frame);
        hit.alpha = 0.001;
        this.makeClickable(hit, useHandCursor);

        return hit;
    }

    makeClickable(image, useHandCursor = true) {
        image.setInteractive({
            hitArea: image,
            hitAreaCallback: isSolidAt,
            useHandCursor: useHandCursor
        });
    }

    addBlocker(x, y, frame) {
        const blocker = this.add.image(x, y, frame);
        blocker.alpha = 0.001;
        blocker.setInteractive();

        return blocker;
    }

    addButton(frame, [x, y], [overX, overY] = [x, y], [hitX, hitY] = [overX, overY], [downX, downY] = [overX, overY]) {
        this.add.image(x, y, frame);

        return this.addHoverButton(frame, [overX, overY], [hitX, hitY], [downX, downY]);
    }

    addHoverButton(frame, [overX, overY], [hitX, hitY] = [overX, overY], [downX, downY] = [overX, overY]) {
        const over = this.add.image(overX, overY, `${frame}Over`);
        over.visible = false;
        const down = this.add.image(downX, downY, `${frame}Down`);
        down.visible = false;

        const hit = this.addHitArea(hitX, hitY, `${frame}Hit`);
        hit.hoverImages = [over, down];
        hit.on("pointerover", () => {
            over.visible = true;
        });

        hit.on("pointerout", () => {
            over.visible = false;
            down.visible = false;
        });

        hit.on("pointerdown", () => {
            down.visible = true;
        });

        hit.on("pointerup", () => {
            down.visible = false;
        });

        return hit;
    }

    addLoop(x, y, clip, length) {
        const sprite = this.add.sprite(x, y, `${clip}/0001`);
        this.createAnimation(clip, length);
        sprite.play(`${this.key}/${clip}`);

        return sprite;
    }

    createAnimation(clip, length, repeat = -1) {
        this.addAnimation(clip, clip, frameRange(1, length), repeat);
    }

    createLoopWithIntro(clip, introLength, length) {
        this.createSequence(clip, 1, introLength);
        this.addAnimation(clip, clip, frameRange(introLength + 1, length), -1);
    }

    createSequence(clip, first, last, { rewind = false, repeat = 0 } = {}) {
        const frames = frameRange(first, last);
        if(rewind) {
            frames.push(1);
        }

        this.addAnimation(`${clip}/from${frameNumber(first)}`, clip, frames, repeat);
    }

    addAnimation(name, clip, frames, repeat) {
        createAnimation({
            "scene": this.scene,
            "logicalAnimationKey": this.textureKey,
            "phaserAnimationKey": `${this.key}/${name}`,
            "textureKey": this.textureKey,
            "framePrefix": `${clip}/`,
            "frames": frames.map(frameNumber),
            "frameRate": 24,
            "repeat": repeat
        });
    }

    playSound(name, loops, volume) {
        this.scene.playSound(name, loops, volume);
    }

    isPointerOver(pointer, image) {
        return isSolidAt(image, pointer.x - this.container.x - image.x, pointer.y - this.container.y - image.y);
    }

    showOnFrames(sprite, object, first, last = first) {
        if(sprite.attached == null) {
            sprite.attached = [];
            sprite.on("animationstart", () => this.refresh(sprite));
            sprite.on("animationupdate", () => this.refresh(sprite));
        }

        sprite.attached.push({ object: object, first: first, last: last });
        this.refresh(sprite);
    }

    followFrames(sprite, ...followers) {
        sprite.followers = followers;
        sprite.on("animationstart", () => this.refresh(sprite));
        sprite.on("animationupdate", () => this.refresh(sprite));
        this.refresh(sprite);
    }

    refresh(sprite) {
        for(const follower of sprite.followers ?? []) {
            const loopFrame = sprite.frame.name.replace(clipName(sprite), clipName(follower));
            const stillFrame = `${clipName(follower)}/${frameNumber(currentFrame(sprite))}`;
            follower.setFrame(follower.texture.has(loopFrame) ? loopFrame : stillFrame);
        }

        if(sprite.attached == null) {
            return;
        }

        const frame = currentFrame(sprite);
        for(const { object, first, last } of sprite.attached) {
            object.visible = sprite.visible && frame >= first && frame <= last;
            if(!object.visible) {
                object.hoverImages?.forEach((image) => image.setVisible(false));
            }
        }
    }

    onFrame(sprite, frame, callback) {
        if(sprite.frameScripts == null) {
            sprite.frameScripts = {};
            sprite.on("animationstart", () => this.runFrameScript(sprite));
            sprite.on("animationupdate", () => this.runFrameScript(sprite));
        }

        sprite.frameScripts[frame] = callback;
    }

    soundOnFrames(sprite, sound, ...frames) {
        for(const frame of frames) {
            this.onFrame(sprite, frame, () => this.playSound(sound));
        }
    }

    onLoopFrame(sprite, frame, loopFrame, callback) {
        const name = `${clipName(sprite)}/${frameNumber(frame)}/${frameNumber(loopFrame)}`;
        const check = (animation, animationFrame) => {
            if(animationFrame.textureFrame === name) {
                callback();
            }
        };
        sprite.on("animationstart", check);
        sprite.on("animationupdate", check);
    }

    runFrameScript(sprite) {
        const frame = currentFrame(sprite);
        if(frame === sprite.scriptFrame) {
            return;
        }

        sprite.scriptFrame = frame;
        sprite.frameScripts[frame]?.();
    }

    findFrame(sprite, target) {
        if(typeof target === "number") {
            return target;
        }

        return sprite.labels?.[target] ?? currentFrame(sprite);
    }

    goto(sprite, target) {
        const frame = `${clipName(sprite)}/${frameNumber(this.findFrame(sprite, target))}`;
        const loop = `${this.key}/${frame}`;
        sprite.off("animationcomplete");
        if(this.scene.anims.exists(loop)) {
            this.playLoop(sprite, loop);
            this.refresh(sprite);

            return;
        }

        sprite.stop();
        sprite.setFrame(frame);
        this.refresh(sprite);
        if(sprite.frameScripts != null) {
            this.runFrameScript(sprite);
        }
    }

    playLoop(sprite, loop) {
        const intro = `${loop}/from0001`;
        if(!this.scene.anims.exists(intro)) {
            sprite.play(loop);
            return;
        }

        sprite.play(intro);
        sprite.once("animationcomplete", () => sprite.play(loop));
    }

    play(sprite, target, onComplete) {
        const frame = this.findFrame(sprite, target);
        const key = `${this.key}/${clipName(sprite)}/from${frameNumber(frame)}`;
        if(!this.scene.anims.exists(key)) {
            this.goto(sprite, frame);
            onComplete?.();

            return;
        }

        sprite.off("animationcomplete");
        sprite.play(key);
        sprite.once("animationcomplete", () => {
            this.goto(sprite, currentFrame(sprite));
            onComplete?.();
        });
    }

    nextFrame(sprite) {
        const frame = currentFrame(sprite) + 1;
        if(sprite.texture.has(`${clipName(sprite)}/${frameNumber(frame)}`)) {
            this.goto(sprite, frame);
        }
    }

    prevFrame(sprite) {
        this.goto(sprite, Math.max(1, currentFrame(sprite) - 1));
    }

    destroy() {
        const keys = getAnimation(this.textureKey) ?? [];
        for(const key of keys) {
            this.scene.anims.remove(key);
        }

        keys.length = 0;
        this.container.destroy();
    }
}

export function currentFrame(sprite) {
    return Number(sprite.frame.name.split("/")[1]);
}

export function clipName(sprite) {
    return sprite.frame.name.split("/")[0];
}

export function frameNumber(frame) {
    return String(frame).padStart(4, "0");
}

function frameRange(first, last) {
    return Array.from({ length: last - first + 1 }, (_, i) => first + i);
}

function isSolidAt(image, pointerX, pointerY) {
    const x = Math.floor(pointerX);
    const y = Math.floor(pointerY);
    if(x < 0 || y < 0 || x >= image.width || y >= image.height) {
        return false;
    }

    return alphaMask(image.frame)[y * image.width + x] > 0;
}

const alphaMasks = new WeakMap();

function alphaMask(frame) {
    if(alphaMasks.has(frame)) {
        return alphaMasks.get(frame);
    }

    const width = frame.realWidth;
    const height = frame.realHeight;
    const offset = frame.data.trim ? frame.data.spriteSourceSize : { x: 0, y: 0 };
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(frame.source.image, frame.cutX, frame.cutY, frame.cutWidth, frame.cutHeight, offset.x, offset.y, frame.cutWidth, frame.cutHeight);
    const pixels = context.getImageData(0, 0, width, height).data;
    const mask = new Uint8Array(width * height);
    for(let idx = 0; idx < mask.length; idx++) {
        mask[idx] = pixels[idx * 4 + 3];
    }

    alphaMasks.set(frame, mask);

    return mask;
}
