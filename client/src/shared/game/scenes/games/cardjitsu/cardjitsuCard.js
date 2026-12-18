import { getBounds, getLocaleText } from "../movie/moviePlayer.js";
import { loadCardGroups, tweenClip } from "./cardjitsuHelper.js";

const PICKED_SCALE = 0.4;

const COLOURS = {
    r: { tint: 0xe23c26, glowStrength: 0.45, glowTint: { red: 153, green: 30, blue: 5 } },
    g: { tint: 0x61b946, glowStrength: 0.5, glowTint: { red: 49, green: 93, blue: 35 } },
    b: { tint: 0x1148a1, glowStrength: 0.55, glowTint: { red: 12, green: 41, blue: 158 } },
    p: { tint: 0xa399ca, glowStrength: 0.45, glowTint: { red: 102, green: 77, blue: 101 } },
    o: { tint: 0xf7952b, glowStrength: 0.45, glowTint: { red: 153, green: 86, blue: 15 } },
    y: { tint: 0xfbeb2d, glowStrength: 0.35, glowTint: { red: 150, green: 153, blue: 15 } }
};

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
        Object.assign(this, readCard(data));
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
        this.mc.setPosition(375, 500);
        if(!show) {
            this.setState("back", 0.15);
            return;
        }

        this.setState("front", 0.28);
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
        showCardFace(this.mc, this);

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

    tweenTo(x, y, time) {
        tweenClip(this.scene, this.mc, time, { x: x, y: y }, () => this.emit("tweened"));
    }

    moveToHand(seat, slots) {
        const index = slots.findIndex((slot) => slot == null);
        if(index < 0) {
            return;
        }

        const spacing = this.state === "front" ? 75 : 35;
        slots[index] = this;
        if(seat === 0) {
            this.tweenTo(50 + spacing * index, 385, 0.5);
            return;
        }

        this.tweenTo(710 - spacing * (index + 1), 385, 0.5);
    }

    moveToTable(seat, state) {
        this.setState(state, PICKED_SCALE);
        this.tweenTo(225 + seat * 200, 150, 0.5);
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
            this.setState("front", PICKED_SCALE);
            this.mc.scaleX = 0;
            tweenClip(this.scene, this.mc, time, { scaleX: PICKED_SCALE, x: x }, () => this.emit("flipped"));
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
            if(clip.frame >= 10) {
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

export function readCard(data) {
    const [id, type, element, points, colour, power] = data.split("|");

    return {
        id: Number(id),
        type: Number(type),
        atr: element,
        pt: points,
        color: COLOURS[colour] ?? COLOURS.b,
        pow: Number(power)
    };
}

export function showCardFace(clip, card) {
    clip.child("mc_atr").gotoAndStop(card.atr);
    clip.child("mc_pt.tf_pt")?.setText(card.pt);
    clip.child("mc_col").setTint(card.color.tint);
    glowCard(clip, card.color, card.pow !== 0);
}

export function showCardArt(scene, art, card) {
    const iconName = `icon_${card.type}`;
    art.vars.iconName = iconName;
    art.visible = art.sprite === iconName;
    if(art.visible) {
        return;
    }

    loadCardGroups(scene, [iconName], () => {
        if(art.vars.iconName === iconName && !art.removed) {
            art.load(iconName);
            art.visible = true;
        }
    });
}

function glowCard(clip, color, enable) {
    const glow = clip.child("mc_glow");
    if(glow == null) {
        return;
    }

    glow.visible = enable;
    if(!enable) {
        return;
    }

    const { glowStrength, glowTint } = color;
    glow.setColorTransform([
        glowStrength, glowStrength, glowStrength, 0.8,
        glowTint.red, glowTint.green, glowTint.blue, 0
    ]);
}
