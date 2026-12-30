const SHINE_FRAMES = 350;
const DANCE_POSE = 25;
const FIRST_SPECIAL_POSE = 70;

// sparkles that keep playing on top of the gold puffle

export class PuffleShine {
    constructor(scene, sprite, frameTime) {
        this.sprite = sprite;
        this.count = 0;
        this.image = scene.add.image(0, 0, sprite.texture.key, sprite.frame.name);
        this.image.setDisplayOrigin(sprite.displayOriginX, sprite.displayOriginY);
        this.image.visible = false;

        const timer = scene.time.addEvent({ delay: frameTime, loop: true, callback: () => this.step() });
        this.image.once("destroy", () => timer.remove());
    }

    step() {
        this.count = this.count % SHINE_FRAMES + 1;
        this.sync();
    }

    sync() {
        const { sprite, image } = this;
        const frame = `gold/shine;${this.count}`;
        image.visible = sprite.visible && !hasOwnShine(sprite.frame.name) && sprite.texture.has(frame);
        if(image.visible) {
            image.setFrame(frame);
        }
    }
}

function hasOwnShine(frameName) {
    const pose = Number.parseInt(frameName.split("/")[1], 10);

    return pose === DANCE_POSE || pose >= FIRST_SPECIAL_POSE;
}
