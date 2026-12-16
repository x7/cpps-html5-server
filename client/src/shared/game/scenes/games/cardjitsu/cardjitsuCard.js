import { loadCardGroups } from "./cardjitsuHelper.js";
import { getBounds, getLocaleText } from "../movie/moviePlayer.js";
import { BACK_CARD_SPACING, CARD_BACK_SCALE, CARD_OFFSCREEN, CARD_SCALE, FRONT_CARD_SPACING, PICKED_CARD_SCALE } from "./cardjitsuLayout.js";
import { tweenClip } from "./cardjitsuTween.js";

const COLOURS = {
    r: { tint: 0xe23c26, glowStrength: 0.45, glowTint: { red: 153, green: 30, blue: 5 } },
    g: { tint: 0x61b946, glowStrength: 0.5, glowTint: { red: 49, green: 93, blue: 35 } },
    b: { tint: 0x1148a1, glowStrength: 0.55, glowTint: { red: 12, green: 41, blue: 158 } },
    p: { tint: 0xa399ca, glowStrength: 0.45, glowTint: { red: 102, green: 77, blue: 101 } },
    o: { tint: 0xf7952b, glowStrength: 0.45, glowTint: { red: 153, green: 86, blue: 15 } },
    y: { tint: 0xfbeb2d, glowStrength: 0.35, glowTint: { red: 150, green: 153, blue: 15 } }
};

const GLOW_ALPHA = 0.8;
const EXPLODE_FRAME = 10;

export class Card {
    constructor(game, data) {
        this.game = game;
        this.scene = game.scene;
        this.mc = null;
        this.loaded = false;
        this.locked = true;
        this.state = null;
        this.listeners = {};
        this.update(data);
    }

    update(data) {
        const [id, type, element, points, colour, power] = data.split("|");
        this.id = Number(id);
        this.type = Number(type);
        this.atr = element;
        this.pt = points;
        this.color = COLOURS[colour] ?? COLOURS.b;
        this.pow = Number(power);
    }

    on(event, callback) {
        this.listeners[event] = callback;
    }

    emit(event) {
        this.listeners[event]?.(this);
    }

    get lock() {
        return this.locked;
    }

    set lock(lock) {
        this.locked = lock;
        if(!lock) {
            this.setState("front");
        }
    }

    createGraphic(parent, seat, show) {
        this.mc = parent.attach("card", `card_${seat}_${this.id}`, parent.nextLayer);
        this.mc.setPosition(CARD_OFFSCREEN.x, CARD_OFFSCREEN.y);
        if(!show) {
            this.setState("back", CARD_BACK_SCALE);
            return;
        }

        this.setState("front", CARD_SCALE);
        this.mc.onPress = () => this.onPick();
        this.mc.onRollOver = () => this.onRollOver();
        this.mc.onRollOut = () => this.onRollOut();
    }

    setState(state, scale) {
        this.state = state;
        this.mc.gotoAndStop(state);
        if(scale != null) {
            this.mc.setScale(scale);
        }

        if(state === "back") {
            this.locked = true;
            return;
        }

        if(state === "front" || state === "thumbnail") {
            this.showFace();
        }
    }

    showFace() {
        this.mc.child("mc_atr").gotoAndStop(this.atr);
        this.mc.child("mc_pt.tf_pt")?.setText(this.pt);
        this.mc.child("mc_col").setTint(this.color.tint);
        this.glow(this.pow !== 0);

        const art = this.mc.child("mc_art");
        if(art == null) {
            return;
        }

        art.visible = true;
        if(!this.loaded || art.sprite !== this.artName()) {
            this.loadArt(true);
        }
    }

    disable() {
        this.locked = true;
        this.setState("disabled");
    }

    glow(enable) {
        const clip = this.mc.child("mc_glow");
        if(clip == null) {
            return;
        }

        clip.visible = enable;
        if(!enable) {
            return;
        }

        const { glowStrength, glowTint } = this.color;
        clip.setColorTransform([
            glowStrength, glowStrength, glowStrength, GLOW_ALPHA,
            glowTint.red, glowTint.green, glowTint.blue, 0
        ]);
    }

    tweenTo(x, y, time) {
        tweenClip(this.scene, this.mc, time, { x: x, y: y }, () => this.emit("tweened"));
    }

    tweenToDealtSlots(direction, slots, position) {
        const index = slots.findIndex((slot) => slot == null);
        if(index < 0) {
            return;
        }

        const spacer = this.state !== "front" ? BACK_CARD_SPACING : FRONT_CARD_SPACING;
        slots[index] = this;
        if(direction !== 0) {
            this.tweenTo(position.x - spacer - spacer * index, position.y, 0.5);
            return;
        }

        this.tweenTo(position.x + spacer * index, position.y, 0.5);
    }

    onRollOver() {
        if(this.locked) {
            return;
        }

        this.game.bringCardToFront(this.mc);
        if(this.pow === 0) {
            this.setState("over");
            return;
        }

        this.setState("pow");
        this.mc.child("pow_msg").setText(getLocaleText("pow_" + this.pow));
        this.mc.child("pow_mc").gotoAndStop(this.pow);
    }

    onRollOut() {
        if(this.locked) {
            return;
        }

        this.setState("front");
    }

    onPick() {
        if(this.locked) {
            return;
        }

        this.mc.onPress = null;
        this.mc.onRollOver = null;
        this.mc.onRollOut = null;
        this.emit("picked");
    }

    flip(time) {
        this.loadArt(false, () => this.onFlipInit(time));
    }

    onFlipInit(time) {
        const x = this.mc.x;
        const box = getBounds(this.mc);
        const [left, , right] = box ?? [0, 0, 0];
        const half = (right - left) / 2;
        tweenClip(this.scene, this.mc, time, { scaleX: 0, x: x + half }, () => {
            this.setState("front", PICKED_CARD_SCALE);
            this.mc.scaleX = 0;
            tweenClip(this.scene, this.mc, time, { scaleX: PICKED_CARD_SCALE, x: x }, () => this.emit("flipped"));
        });
    }

    artName() {
        return "icon_" + this.type;
    }

    loadArt(show, callback) {
        loadCardGroups(this.scene, [this.artName()], () => {
            const art = this.mc.child("mc_art");
            if(art == null || this.mc.removed) {
                return;
            }

            if(art.sprite !== this.artName()) {
                art.load(this.artName());
            }

            this.loaded = true;
            art.visible = show;
            callback?.();
        });
    }

    destroy() {
        const boom = this.mc.attach("explosion", "mc_explosion", this.mc.nextLayer);
        if(this.state === "thumbnail") {
            boom.setScale(0.5);
        }

        boom.onEnterFrame = (clip) => {
            if(clip.frame >= EXPLODE_FRAME) {
                clip.onEnterFrame = null;
                this.terminate();
            }
        };
    }

    terminate() {
        this.mc.tween?.stop();
        this.mc.remove();
    }
}
