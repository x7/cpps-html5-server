import Phaser from "phaser";
import { isKeyDown, playSound } from "../movie/movieGameHelper.js";

export class Drill {
    constructor(scene, stage, name, onEnd) {
        this.scene = scene;
        this.stage = stage;
        this.name = name;
        this.onEnd = onEnd;
        this.tickTime = 1000 / 24;
        this.ended = false;
        this.timers = [];
        this.tweens = [];
    }

    // hooks the drills fill in

    showInstructions() {}

    skipInstructions() {}

    update() {}

    step() {
        for(const part of [...this.timers, ...this.tweens]) {
            if(!this.ended && !part.stopped) {
                part.step();
            }
        }

        this.timers = this.timers.filter((timer) => !timer.stopped);
        this.tweens = this.tweens.filter((tween) => !tween.stopped);
        if(!this.ended) {
            this.update();
        }
    }

    after(time, action) {
        const timer = { left: time, stopped: false };
        timer.step = () => {
            timer.left -= this.tickTime;
            if(timer.left <= 0) {
                timer.stopped = true;
                action();
            }
        };
        this.timers.push(timer);

        return timer;
    }

    // the target is { x: 5 }, or { x: [2, 5] } to start somewhere else
    tween(clip, target, seconds, ease = Phaser.Math.Easing.Expo.Out, onDone = () => {}) {
        const steps = Object.entries(target).map(([name, value]) => Array.isArray(value) ? [name, ...value] : [name, clip[name], value]);
        const tween = { time: 0, stopped: false };
        tween.step = () => {
            tween.time += this.tickTime;
            const progress = Math.min(tween.time / (seconds * 1000), 1);
            const eased = progress === 1 ? 1 : ease(progress);
            for(const [name, from, to] of steps) {
                clip[name] = from + (to - from) * eased;
            }

            if(progress === 1) {
                tween.stopped = true;
                onDone();
            }
        };
        this.tweens.push(tween);

        return tween;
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

    // a pie of small slices that runs empty clockwise
    drawClock(clip, sliceCount, emptySlices) {
        clip.slices ??= Array.from({ length: sliceCount }, (slice, index) => {
            const piece = this.attach("clockSlice", 0, 0, clip);
            piece.angle = index * 360 / sliceCount;

            return piece;
        });
        clip.slices.forEach((slice, index) => slice.setVisible(index >= emptySlices));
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
        if(!this.ended) {
            this.ended = true;
            this.onEnd(won);
        }
    }
}

export function shuffle(list) {
    return Phaser.Utils.Array.Shuffle([...list]);
}

// deals the cards in a random order, and shuffles again when there are none left
export function createDeck(cards) {
    let left = [];

    return () => {
        left = left.length === 0 ? shuffle(cards) : left;

        return left.pop();
    };
}
