import { playSound } from "./cardjitsuHelper.js";
import { attachMovie, createEmptyMovieClip, getChild, getNextHighestDepth, loadMovie, removeMovieClip, setDepth, setRGB, setX, setXScale, setY, stop } from "./cardjitsuMovie.js";
import { POS_CENTER } from "./cardjitsuLayout.js";

const BASIC_ANIM = {
    ambient: { dual: false, frames: null, top: true },
    walk: { dual: false, frames: 106, top: true },
    tie: { dual: false, frames: 45, top: true, prefix: "BC" },
    f: { dual: true, frames: 118, top: true },
    s: { dual: true, frames: 100, top: true },
    w: { dual: true, frames: 91, top: true }
};

// frame count and whether the attacker draws on top, from BattleController.POWER_ANIM
const POWER_ANIM = {
    71: [105, 1], 72: [204, 0], 73: [190, 1], 74: [194, 1], 75: [256, 1], 76: [186, 0], 77: [166, 1], 78: [142, 1], 79: [264, 1], 80: [175, 1],
    81: [165, 1], 82: [240, 0], 83: [148, 0], 84: [175, 1], 85: [250, 1], 86: [178, 1], 87: [231, 0], 88: [222, 0], 89: [139, 1], 90: [176, 1],
    91: [295, 0], 92: [183, 1], 93: [225, 0], 94: [292, 1], 95: [355, 0], 96: [166, 0], 97: [223, 1],
    249: [200, 1], 250: [295, 1], 251: [205, 0], 252: [172, 1], 253: [261, 0], 254: [173, 1], 255: [296, 1], 256: [189, 1], 257: [233, 1], 258: [215, 0],
    259: [125, 1], 260: [225, 1],
    349: [145, 0], 350: [225, 1], 351: [294, 0], 352: [196, 0], 353: [139, 1], 354: [222, 0], 355: [183, 1], 356: [245, 0], 357: [190, 1], 358: [135, 0],
    359: [413, 1], 360: [230, 1], 427: [306, 0],
    572: [169, 1], 573: [280, 0], 574: [179, 0], 575: [268, 1], 576: [171, 1], 577: [218, 1], 578: [221, 1], 579: [198, 1], 580: [195, 1], 581: [218, 1],
    582: [275, 0], 583: [181, 1], 584: [248, 0], 585: [235, 0], 586: [208, 1], 587: [230, 1], 588: [249, 1], 589: [205, 1], 590: [276, 1], 591: [180, 0],
    592: [315, 1], 593: [170, 1], 594: [256, 1], 595: [260, 1],
    724: [240, 0], 725: [306, 0], 726: [274, 0], 727: [240, 0], 728: [225, 1], 729: [235, 0], 730: [176, 1], 731: [283, 1], 732: [205, 1], 733: [218, 1],
    734: [306, 0], 735: [380, 0], 736: [166, 0], 737: [290, 1], 738: [380, 0], 739: [204, 1], 740: [225, 0], 741: [296, 1], 742: [296, 1], 743: [258, 0],
    744: [258, 1], 745: [283, 1], 746: [320, 1], 747: [294, 1], 748: [355, 0], 749: [166, 0], 750: [223, 1], 804: [339, 0]
};

export const BELT_COLOR = [null, 0xffffff, 0xffff00, 0xff6600, 0x33cc00, 0x0033cc, 0xcc0000, 0x6600ff, 0x663300, 0x444444, 0x444444];
const BODY_PARTS = ["body_mc", "frontArm_mc", "backArm_mc"];
// second frontArm_mc layers that also hold body art (pow 260, 350, 728)
const EXTRA_BODY_PARTS = ["PAAM215", "PRAO292", "PACC215"];
const BELT_PARTS = ["belt_mc", "beltline_mc"];
const SENSEI_PARTS = ["sensay_mc", "sensay2_mc", "sensay_mc2"];
export const MODE_SENSEI = 3;

export function hasPowerAnim(type) {
    return POWER_ANIM[type] != null;
}

export class BattleController {
    constructor(scene, mc, onDone) {
        this.scene = scene;
        this.mc = mc;
        this.onDone = onDone;
        this.battles = [null, null];
        this.holders = {};
        for(const [name, anim] of Object.entries(BASIC_ANIM)) {
            this.addHolders(name, anim.dual);
        }
    }

    addHolders(name, dual) {
        const files = dual ? [name + "_attack", name + "_react"] : [name];
        for(const file of files) {
            if(this.holders[file] != null) {
                continue;
            }

            const holder = createEmptyMovieClip(this.mc, file, getNextHighestDepth(this.mc));
            loadMovie(holder, file);
            this.holders[file] = holder;
        }
    }

    getAnim(name) {
        if(!name.startsWith("pow_")) {
            return BASIC_ANIM[name];
        }

        const [frames, top] = POWER_ANIM[name.slice(4)];

        return { dual: true, frames: frames, top: top === 1 };
    }

    animate(winseat, name, noTieSfx) {
        for(const battle of this.battles) {
            removeMovieClip(battle);
        }

        const anim = this.getAnim(name);
        if(!anim.dual) {
            this.battles = [this.attach(name, name, "battle0_mc", 1), this.attach(name, name, "battle1_mc", 2)];
            if(name === "tie" && !noTieSfx) {
                playSound(this.scene, anim.prefix + "tie_sfx");
            }
        }

        if(anim.dual) {
            this.addHolders(name, true);
            const first = winseat === 0 ? "attack" : "react";
            const second = winseat === 0 ? "react" : "attack";
            this.battles = [this.attach(`${name}_${first}`, first, "battle0_mc", 1), this.attach(`${name}_${second}`, second, "battle1_mc", 2)];

            const top = this.holders[name + (anim.top ? "_attack" : "_react")];
            setDepth(top, getNextHighestDepth(this.mc));
        }

        setXScale(this.battles[0], -100);
        setXScale(this.battles[1], 100);
        this.hideClips(0, this.scene.mode === MODE_SENSEI ? BELT_PARTS : SENSEI_PARTS);
        this.hideClips(1, SENSEI_PARTS);
        this.frameCount = 1;
        this.mc.onEnterFrame = anim.frames == null ? null : () => this.onBattleEnterFrame(name, anim.frames);
    }

    attach(file, exportName, name, depth) {
        const clip = attachMovie(this.holders[file], exportName, name, depth);
        setX(clip, POS_CENTER.x);
        setY(clip, POS_CENTER.y);

        return clip;
    }

    hideClips(seat, names) {
        for(const name of names) {
            const clip = getChild(this.battles[seat], name);
            if(clip != null) {
                clip.visible = false;
            }
        }
    }

    setColor(player) {
        const battle = this.battles[player.seat];
        for(const part of BODY_PARTS) {
            setRGB(getChild(battle, part), player.color);
        }

        for(const child of battle.children) {
            if(EXTRA_BODY_PARTS.includes(child.sprite)) {
                setRGB(child, player.color);
            }
        }
    }

    setBeltColor(player) {
        if(player.rank === 0) {
            this.hideClips(player.seat, BELT_PARTS);
            return;
        }

        setRGB(getChild(this.battles[player.seat], "belt_mc"), BELT_COLOR[player.rank]);
    }

    onBattleEnterFrame(name, frames) {
        this.frameCount++;
        if(this.frameCount < frames) {
            return;
        }

        for(const battle of this.battles) {
            for(const child of battle?.children ?? []) {
                stop(child);
            }
        }

        this.mc.onEnterFrame = null;
        this.onDone(name);
    }
}
