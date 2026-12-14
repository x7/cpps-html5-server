import { loadGroups } from "./cardjitsuHelper.js";
import { attachMovie, getBounds, getChild, getLocaleText, getNextHighestDepth, getX, gotoAndStop, loadMovie, removeMovieClip, setColorTransform, setRGB, setText, setX, setXScale, setY, setYScale } from "./cardjitsuMovie.js";
import { DEALT_BACK_SPACER, DEALT_FRONT_SPACER, POS_CARD_OFFSCREEN, SCALE_CARD_BACK, SCALE_CARD_FLIP, SCALE_CARD_NORMAL } from "./cardjitsuLayout.js";
import { tweenClip } from "./cardjitsuTween.js";

const COLORS = {
    r: { col: 0xe23c26, glow: [45, 153, 45, 30, 45, 5] },
    g: { col: 0x61b946, glow: [50, 49, 50, 93, 50, 35] },
    b: { col: 0x1148a1, glow: [55, 12, 55, 41, 55, 158] },
    p: { col: 0xa399ca, glow: [45, 102, 45, 77, 45, 101] },
    o: { col: 0xf7952b, glow: [45, 153, 45, 86, 45, 15] },
    y: { col: 0xfbeb2d, glow: [35, 150, 35, 153, 35, 15] }
};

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
        const parts = data.split("|");
        this.id = Number(parts[0]);
        this.type = Number(parts[1]);
        this.atr = parts[2];
        this.pt = parts[3];
        this.color = COLORS[parts[4]] ?? COLORS.b;
        this.pow = Number(parts[5]);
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
        this.mc = attachMovie(parent, "card", `card_${seat}_${this.id}`, getNextHighestDepth(parent));
        setX(this.mc, POS_CARD_OFFSCREEN.x);
        setY(this.mc, POS_CARD_OFFSCREEN.y);
        if(!show) {
            this.setState("back", SCALE_CARD_BACK);
            return;
        }

        this.setState("front", SCALE_CARD_NORMAL);
        this.mc.onPress = () => this.onPick();
        this.mc.onRollOver = () => this.onRollOver();
        this.mc.onRollOut = () => this.onRollOut();
    }

    setState(state, scale) {
        this.state = state;
        gotoAndStop(this.mc, state);
        if(scale != null) {
            setXScale(this.mc, scale);
            setYScale(this.mc, scale);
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
        gotoAndStop(getChild(this.mc, "mc_atr"), this.atr);
        setText(getChild(this.mc, "mc_pt.tf_pt"), this.pt);
        setRGB(getChild(this.mc, "mc_col"), this.color.col);
        this.glow(this.pow !== 0);

        const art = getChild(this.mc, "mc_art");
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
        const clip = getChild(this.mc, "mc_glow");
        if(clip == null) {
            return;
        }

        clip.visible = enable;
        if(!enable) {
            return;
        }

        const [ra, rb, ga, gb, ba, bb] = this.color.glow;
        setColorTransform(clip, [ra / 100, ga / 100, ba / 100, 0.8, rb, gb, bb, 0]);
    }

    tweenTo(x, y, time) {
        tweenClip(this.scene, this.mc, time, { x: x, y: y }, () => this.emit("tweened"));
    }

    tweenToDealtSlots(dir, slots, pos) {
        const idx = slots.findIndex((slot) => slot == null);
        if(idx < 0) {
            return;
        }

        const spacer = this.state !== "front" ? DEALT_BACK_SPACER : DEALT_FRONT_SPACER;
        slots[idx] = this;
        if(dir !== 0) {
            this.tweenTo(pos.x - spacer - spacer * idx, pos.y, 0.5);
            return;
        }

        this.tweenTo(pos.x + spacer * idx, pos.y, 0.5);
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
        setText(getChild(this.mc, "pow_msg"), getLocaleText("pow_" + this.pow));
        gotoAndStop(getChild(this.mc, "pow_mc"), this.pow);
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
        const x = getX(this.mc);
        const box = getBounds(this.mc);
        const half = box == null ? 0 : (box[2] - box[0]) / 2;
        tweenClip(this.scene, this.mc, time, { xscale: 0, x: x + half }, () => {
            this.setState("front", SCALE_CARD_FLIP);
            setXScale(this.mc, 0);
            tweenClip(this.scene, this.mc, time, { xscale: SCALE_CARD_FLIP, x: x }, () => this.emit("flipped"));
        });
    }

    artName() {
        return "icon_" + this.type;
    }

    loadArt(show, callback) {
        loadGroups(this.scene, [this.artName()], () => {
            const art = getChild(this.mc, "mc_art");
            if(art == null || this.mc.removed) {
                return;
            }

            if(art.sprite !== this.artName()) {
                loadMovie(art, this.artName());
            }

            this.loaded = true;
            art.visible = show;
            callback?.();
        });
    }

    destroy() {
        const boom = attachMovie(this.mc, "explosion", "mc_explosion", getNextHighestDepth(this.mc));
        if(this.state === "thumbnail") {
            setXScale(boom, 50);
            setYScale(boom, 50);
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
        removeMovieClip(this.mc);
    }
}
