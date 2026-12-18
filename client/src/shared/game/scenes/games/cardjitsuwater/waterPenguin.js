const DARKNESS = 50;

const ACTIONS = {
    idle: { lastFrame: 15, next: "idle" },
    f: { lastFrame: 32, next: "summonIdle" },
    summonIdle: { lastFrame: 47, next: "summonIdle" },
    fthrow: { lastFrame: 143, next: "idle" },
    jump: { lastFrame: 178, next: "spin" },
    spin: { lastFrame: 183, next: "spin" },
    land: { lastFrame: 196, next: "idle" },
    v: { lastFrame: 241, next: null },
    d: { lastFrame: 251, next: "d" }
};

export class WaterPenguin {
    constructor(player) {
        this.player = player;
        this.clip = null;
        this.action = "idle";
        this.throwsNext = false;
    }

    get parts() {
        return this.clip.child("character.idle_react").children;
    }

    moveTo(clip) {
        if(this.clip != null) {
            this.stop();
            this.clip.visible = false;
        }

        this.clip = clip;
        this.clip.visible = true;
        this.dress();
        if(this.player.summonedElement != null) {
            this.summon(this.player.summonedElement);
            return;
        }

        this.play("idle");
    }

    dress() {
        const { isLocal, colour } = this.player;
        for(const part of this.parts) {
            part.visible = this.isShown(part.name);
            if(part.name.includes("color")) {
                part.setTint(isLocal ? colour : darken(colour));
            }
        }

        if(!isLocal) {
            this.clip.child("character").setColorTransform([1, 1, 1, 1, -DARKNESS, -DARKNESS, -DARKNESS, 0]);
        }
    }

    isShown(partName) {
        if(partName.includes("host")) {
            return this.player.isLocal;
        }

        if(partName.includes("sensei")) {
            return this.player.sensei;
        }

        return !(partName.includes("ninja") && this.player.sensei);
    }

    summon(element) {
        this.clip.child("character.idle_react.fg_element").vars.element = element;
        this.play("f");
    }

    throwElement(element) {
        if(this.action === "f" || this.action === "summonIdle") {
            this.play("fthrow");
            return;
        }

        this.summon(element);
        this.throwsNext = true;
    }

    play(action) {
        this.action = action;
        this.throwsNext = false;
        for(const part of this.parts) {
            part.gotoAndPlay(action);
        }
    }

    stop() {
        for(const part of this.parts) {
            part.stop();
        }
    }

    update() {
        const { lastFrame, next } = ACTIONS[this.action];
        if(this.clip.child("character.idle_react.fg_orb").frame < lastFrame) {
            return;
        }

        if(next == null) {
            this.stop();
            return;
        }

        this.play(this.throwsNext ? "fthrow" : next);
    }
}

function darken(colour) {
    const channels = [16, 8, 0].map((shift) => Math.max(0, (colour >> shift & 255) - DARKNESS) << shift);

    return channels[0] | channels[1] | channels[2];
}
