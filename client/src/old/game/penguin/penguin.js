const PENGUIN_COLORS = {
    1: 0x003366,
    2: 0x009900,
    3: 0xff3299,
    4: 0x333333,
    5: 0xcc0000,
    6: 0xff6500,
    7: 0xffcc00,
    8: 0x650099,
    9: 0x996600,
    10: 0xff6565,
    11: 0x006600,
    12: 0x0099cc,
    13: 0x8ae302,
    15: 0x02a797
};

export class Penguin {
    constructor(username) {
        this.username = username;
        this.color = 1;
        this.pose = "down";
        this.penguinContainer = null;
        this.labels = null;
        this.body = null;
        this.overlay = null;
    }

    createPenguin(scene, x, y) {
        const scale = 0.87;
        const labelDepth = 1000000;

        this.deletePenguin();

        const shadow = scene.add.image(0, 0, "penguin", "penguin/shadow");
        this.penguinContainer = scene.add.container(x, y, [shadow]);
        this.penguinContainer.setScale(scale);

        if(this.isLocalPlayer()) {
            const ring = scene.add.image(0, 0, "penguin", "penguin/ring");
            this.penguinContainer.add(ring);
        }

        this.body = scene.add.sprite(0, 0, "penguin", "penguin/body/0");
        this.body.setTint(getColorTint(this.color));
        this.overlay = scene.add.sprite(0, 0, "penguin", "penguin/overlay/0");
        this.penguinContainer.add([this.body, this.overlay]);

        const nickname = scene.add.text(0, 27, this.username, { fontFamily: "Arial", fontSize: "24px", color: "#000000" });
        nickname.setOrigin(0.5, 0);
        this.labels = scene.add.container(x, y, [nickname]);
        this.labels.setDepth(labelDepth);

        this.updateDepth();
        this.setPose("down");
    }

    deletePenguin() {
        if(this.penguinContainer == null) {
            return;
        }

        this.penguinContainer.destroy();
        this.labels.destroy();
        this.penguinContainer = null;
        this.labels = null;
    }

    getPose(x, y) {
        const poses = ["down", "bottom_left", "left", "top_left", "up", "top_right", "right", "bottom_right"];

        let angle = Math.trunc(Math.atan2(y - this.getY(), x - this.getX()) * 180 / Math.PI - 90);
        if(angle < 0) {
            angle += 360;
        }

        return poses[Math.round(angle / 45) % 8];
    }

    setPose(pose) {
        const frames = { down: 1, bottom_left: 2, left: 3, top_left: 4, up: 5, top_right: 6, right: 7, bottom_right: 8 };

        this.pose = pose;
        this.playFrame(frames[pose]);
    }

    playFrame(frame) {
        if(!this.body.texture.has(`penguin/body/${frame - 1};1`)) {
            this.body.stop();
            this.overlay.stop();
            this.body.setFrame(`penguin/body/${frame - 1}`);
            this.overlay.setFrame(`penguin/overlay/${frame - 1}`);
            return;
        }

        this.body.play(getFrameAnimation(this.body.scene, "body", frame));
        this.overlay.play(getFrameAnimation(this.overlay.scene, "overlay", frame));
    }

    updateDepth() {
        const playerDepth = 901;
        this.penguinContainer.setDepth(Math.floor(this.getY() / 2) * 1000 + playerDepth);
    }

    isLocalPlayer() {
        return false;
    }

    getPenguinContainer() {
        return this.penguinContainer;
    }

    getUsername() {
        return this.username;
    }

    getColor() {
        return this.color;
    }

    setColor(color) {
        this.color = color;
    }

    getX() {
        return this.penguinContainer.x;
    }

    setX(x) {
        this.penguinContainer.x = x;
        this.labels.x = x;
    }

    getY() {
        return this.penguinContainer.y;
    }

    setY(y) {
        this.penguinContainer.y = y;
        this.labels.y = y;
        this.updateDepth();
    }
}

export function getColorTint(color) {
    return PENGUIN_COLORS[color] ?? PENGUIN_COLORS[1];
}

function getFrameAnimation(scene, layer, frame) {
    const key = `penguin_${layer}_${frame}`;
    if(scene.anims.exists(key)) {
        return key;
    }

    const texture = scene.textures.get("penguin");
    const frames = [];
    for(let sub = 1; texture.has(`penguin/${layer}/${frame - 1};${sub}`); sub++) {
        frames.push({ key: "penguin", frame: `penguin/${layer}/${frame - 1};${sub}` });
    }

    scene.anims.create({ key: key, frames: frames, frameRate: 24, repeat: -1 });

    return key;
}
