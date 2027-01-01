import Phaser from "phaser";
import { isKeyDown, playSound } from "../movie/movieGameHelper.js";

export class Drill {
    constructor(scene, stage, name, onEnd, puzzle) {
        this.scene = scene;
        this.stage = stage;
        this.name = name;
        this.onEnd = onEnd;
        this.puzzle = puzzle ?? this.createPuzzle();
        this.moves = [];
        this.tickTime = 1000 / 24;
        this.ended = false;
        this.timers = [];
        this.tweens = [];
        this.listeners = [];
    }

    createPuzzle() {}

    showInstructions() {}

    startGame() {}

    skipInstructions() {
        this.startGame();
    }

    update() {}

    step() {
        const timerCount = this.timers.length;
        const tweenCount = this.tweens.length;
        for(let i = 0; i < timerCount; i++) {
            this.stepTimer(this.timers[i]);
        }

        for(let i = 0; i < tweenCount; i++) {
            this.stepTween(this.tweens[i]);
        }

        removeStopped(this.timers);
        removeStopped(this.tweens);
        if(!this.ended) {
            this.update();
        }
    }

    after(time, action) {
        const timer = { left: time, action: action, stopped: false };
        this.timers.push(timer);

        return timer;
    }

    stepTimer(timer) {
        if(this.ended || timer.stopped) {
            return;
        }

        timer.left -= this.tickTime;
        if(timer.left <= 0) {
            timer.stopped = true;
            timer.action();
        }
    }

    tween(clip, target, seconds, ease, onDone) {
        const tween = { clip: clip, from: {}, to: {}, duration: seconds * 1000, ease: ease, onDone: onDone, time: 0, stopped: false };
        for(const name of Object.keys(target)) {
            const value = target[name];
            tween.from[name] = clip[name];
            tween.to[name] = value;
            if(Array.isArray(value)) {
                tween.from[name] = value[0];
                tween.to[name] = value[1];
            }
        }

        this.tweens.push(tween);

        return tween;
    }

    stepTween(tween) {
        if(this.ended || tween.stopped) {
            return;
        }

        tween.time += this.tickTime;
        const progress = Math.min(tween.time / tween.duration, 1);
        const eased = progress === 1 ? 1 : tween.ease(progress);
        for(const name of Object.keys(tween.to)) {
            tween.clip[name] = tween.from[name] + (tween.to[name] - tween.from[name]) * eased;
        }

        if(progress < 1) {
            return;
        }

        tween.stopped = true;
        if(tween.onDone != null) {
            tween.onDone();
        }
    }

    listen(emitter, event, handler) {
        emitter.on(event, handler);
        this.listeners.push({ emitter: emitter, event: event, handler: handler });
    }

    attach(exportName, x = 0, y = 0, parent = this.stage) {
        const clip = parent.attach(exportName, `${exportName}${parent.nextLayer}`, parent.nextLayer);
        clip.setPosition(x, y);

        return clip;
    }

    attachEngageButton(parent, onEngage) {
        const holder = this.attach("lib_btn_engage_holder", 0, 0, parent);
        holder.setPosition(445 - holder.width, 277 - holder.height);
        const button = holder.child("button");
        button.onRelease = onEngage;

        return button;
    }

    drawClock(clip, sliceCount, emptySlices) {
        if(clip.slices == null) {
            clip.slices = [];
            for(let i = 0; i < sliceCount; i++) {
                const slice = this.attach("clockSlice", 0, 0, clip);
                slice.angle = i * 360 / sliceCount;
                clip.slices.push(slice);
            }
        }

        for(let i = 0; i < clip.slices.length; i++) {
            clip.slices[i].setVisible(i >= emptySlices);
        }
    }

    isKeyDown(name) {
        return isKeyDown(this.scene, Phaser.Input.Keyboard.KeyCodes[name]);
    }

    playSound(name, config) {
        return playSound(this.scene, `${this.name}_${name}`, config);
    }

    succeed() {
        this.end(true);
    }

    fail() {
        this.end(false);
    }

    end(won) {
        if(this.ended) {
            return;
        }

        this.close();
        this.onEnd(won, this.moves);
    }

    close() {
        this.ended = true;
        for(const listener of this.listeners) {
            listener.emitter.off(listener.event, listener.handler);
        }

        this.listeners = [];
    }
}

function removeStopped(parts) {
    for(let i = parts.length - 1; i >= 0; i--) {
        if(parts[i].stopped) {
            parts.splice(i, 1);
        }
    }
}

export function createNumbers(count, limit) {
    const numbers = [];
    for(let i = 0; i < count; i++) {
        numbers.push(Math.floor(Math.random() * limit));
    }

    return numbers;
}

export function shuffle(list) {
    return Phaser.Utils.Array.Shuffle([...list]);
}

export function createDeck(cards) {
    let left = [];

    return () => {
        if(left.length === 0) {
            left = shuffle(cards);
        }

        return left.pop();
    };
}
