import { getRoomDepth } from "../roomDepth.js";

export class RoomPuffle {
    constructor(scene, data, owned, notifyFrames) {
        this.scene = scene;
        this.data = data;
        this.owned = owned;
        this.notifyFrames = notifyFrames;
        this.sprite = null;
        this.tween = null;
        this.brain = null;
        this.path = [];
        this.lastPath = [];
        this.lastAction = "play";
        this.notify = {};
        this.springInStep = false;
        this.hidden = false;
        this.speed = 8;
        this.frameTime = 1000 / 24;
        this.registration = 520;
        this.depthOffset = 902;
        this.brainBase = 10000;
        this.brainModifier = 10;
        this.resetNotify();
    }

    createSprite(x, y, textureKey, colour) {
        this.textureKey = textureKey;
        this.colour = colour;
        this.sprite = this.scene.add.sprite(x, y, textureKey, `${colour}/0;1`);
        this.sprite.setDisplayOrigin(this.registration, this.registration);
        this.showFrame(1);
        this.updateDepth();
        this.updateVisible();

        if(!this.owned) {
            return;
        }

        this.sprite.setInteractive({ pixelPerfect: true, useHandCursor: true });
        this.sprite.on("pointerup", () => this.onClick());
        this.startBrain();
    }

    setHidden(hidden) {
        this.hidden = hidden;
        this.updateVisible();
    }

    isShown() {
        return !this.hidden && !this.data.walking;
    }

    updateVisible() {
        this.sprite.visible = this.isShown();
        if(this.sprite.input) {
            this.sprite.input.enabled = this.sprite.visible;
        }
    }

    updateDepth() {
        this.sprite.setDepth(getRoomDepth(this.sprite.y, this.depthOffset));
    }

    showFrame(frame) {
        this.stopMoving();
        this.sprite.play(this.getFrameAnimation(frame - 1));
        this.startBrain();
    }

    moveTo(x, y, springInStep) {
        if(!this.scene.collisionMap.isWalkable(x, y)) {
            return;
        }

        if(springInStep) {
            this.springInStep = true;
        }

        this.setPath([{ x, y }]);
        this.moveOnPath();
        this.startBrain();
    }

    setPath(path) {
        this.path = [...path];
        this.lastPath = [...path];
    }

    moveOnPath() {
        if(this.path.length > 0 && this.path[0].x === this.sprite.x && this.path[0].y === this.sprite.y) {
            this.path.shift();
        }

        const point = this.path.shift();
        if(point == null) {
            this.onMoveComplete();
            return;
        }

        this.moveToPoint(point);
    }

    moveToPoint(point) {
        const distance = Math.hypot(point.x - this.sprite.x, point.y - this.sprite.y);
        const direction = getDirection(this.sprite.x, this.sprite.y, point.x, point.y);
        const walkFrame = this.springInStep ? direction + 16 : direction + 8;

        this.stopMoving();
        this.sprite.play(this.getFrameAnimation(walkFrame - 1));
        this.tween = this.scene.tweens.add({
            targets: this.sprite,
            x: point.x,
            y: point.y,
            duration: distance / this.speed * this.frameTime,
            ease: "Linear",
            onUpdate: () => this.updateDepth(),
            onComplete: () => {
                this.tween = null;
                this.sprite.play(this.getFrameAnimation(direction - 1));
                this.moveOnPath();
            }
        });
    }

    stopMoving() {
        if(this.tween == null) {
            return;
        }

        this.tween.remove();
        this.tween = null;
    }

    canThink() {
        return this.owned && !this.data.walking;
    }

    startBrain() {
        if(!this.canThink()) {
            return;
        }

        this.stopBrain();

        const delay = Math.round(Math.random() * this.brainModifier) * 1000 + this.brainBase;
        this.brain = this.scene.time.addEvent({ delay, loop: true, callback: () => this.handleBrain() });
    }

    stopBrain() {
        if(this.brain == null) {
            return;
        }

        this.brain.remove();
        this.brain = null;
    }

    handleBrain() {
        const moved = this.lastAction === "move";
        this.lastAction = moved ? "play" : "move";
        if(moved && this.notifyLowStat()) {
            return;
        }

        if(moved) {
            this.resetNotify();
        }

        if(!moved && this.trySelfInteraction()) {
            return;
        }

        this.requestMove();
        this.startBrain();
    }

    resetNotify() {
        for(const mood of Object.keys(this.notifyFrames)) {
            this.notify[mood] = true;
        }
    }

    notifyLowStat() {
        const moods = this.getLowMoods();
        for(const [mood, frame] of Object.entries(this.notifyFrames)) {
            if(moods[mood] && this.notify[mood]) {
                this.notify[mood] = false;
                this.requestFrame(frame);
                return true;
            }
        }

        return false;
    }

    trySelfInteraction() {
        return false;
    }

    onMoveComplete() {
    }

    getFrameAnimation(frame) {
        const scene = this.scene;
        const key = `${this.textureKey}_${frame}`;
        if(scene.anims.exists(key)) {
            return key;
        }

        const texture = scene.textures.get(this.textureKey);
        const frames = [];
        for(let sub = 1; texture.has(`${this.colour}/${frame};${sub}`); sub++) {
            frames.push({ key: this.textureKey, frame: `${this.colour}/${frame};${sub}` });
        }

        scene.anims.create({ key, frames, frameRate: 24, repeat: getFrameRepeat(frame) });

        return key;
    }

    destroy() {
        this.stopBrain();
        this.stopMoving();
        this.sprite?.destroy();
        this.sprite = null;
    }
}

function getDirection(fromX, fromY, toX, toY) {
    let angle = Math.trunc(Math.atan2(toY - fromY, toX - fromX) * 180 / Math.PI - 90);
    if(angle < 0) {
        angle += 360;
    }

    const direction = Math.round(angle / 45) + 1;
    if(direction > 8) {
        return 1;
    }

    return direction;
}

function getFrameRepeat(frame) {
    if(frame < 24 || frame === 25) {
        return -1;
    }

    return 0;
}
