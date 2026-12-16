import { playSound } from "../movie/movieGameHelper.js";
import movieNames from "../../../gamedata/games/cardjitsu/movieNames.json";
import powerCards from "../../../gamedata/games/cardjitsu/powerCards.json";
import { BELT_COLOURS } from "./cardjitsuBelts.js";
import { RING_CENTER } from "./cardjitsuLayout.js";

const BOTH_PENGUINS = { dual: false };
const ATTACK_AND_REACT = { dual: true, inFront: "winner" };

const BASIC_ANIMATIONS = {
    ambient: { ...BOTH_PENGUINS, loops: true },
    walk: BOTH_PENGUINS,
    tie: BOTH_PENGUINS,
    f: ATTACK_AND_REACT,
    s: ATTACK_AND_REACT,
    w: ATTACK_AND_REACT
};

const BODY_PARTS = ["body_mc", "frontArm_mc", "backArm_mc"];
const BELT_PARTS = ["belt_mc", "beltline_mc"];
const SENSEI_PARTS = ["sensay_mc", "sensay2_mc", "sensay_mc2"];
const MODE_SENSEI = 3;

function findPowerCard(cardId) {
    return powerCards.find((card) => card.id === cardId);
}

export function hasPowerAnimation(cardId) {
    return findPowerCard(cardId) != null;
}

export class BattleController {
    constructor(scene, world, onDone) {
        this.scene = scene;
        this.mc = world;
        this.onDone = onDone;
        this.battles = [null, null];
        this.holders = {};
        for(const [name, animation] of Object.entries(BASIC_ANIMATIONS)) {
            this.addHolders(name, animation.dual);
        }
    }

    addHolders(name, dual) {
        const files = dual ? [name + "_attack", name + "_react"] : [name];
        for(const file of files) {
            if(this.holders[file] != null) {
                continue;
            }

            const holder = this.mc.createEmpty(file, this.mc.nextLayer);
            holder.load(file);
            this.holders[file] = holder;
        }
    }

    getAnimation(name) {
        if(!name.startsWith("pow_")) {
            return BASIC_ANIMATIONS[name];
        }

        const cardId = Number(name.replace("pow_", ""));

        return { dual: true, inFront: findPowerCard(cardId).inFront };
    }

    animate(winseat, name, noTieSfx) {
        for(const battle of this.battles) {
            battle?.remove();
        }

        const animation = this.getAnimation(name);
        if(!animation.dual) {
            this.battles = [this.attach(name, name, "battle0_mc", 1), this.attach(name, name, "battle1_mc", 2)];
            if(name === "tie" && !noTieSfx) {
                playSound(this.scene, "BCtie_sfx");
            }
        }

        if(animation.dual) {
            this.addHolders(name, true);
            const first = winseat === 0 ? "attack" : "react";
            const second = winseat === 0 ? "react" : "attack";
            this.battles = [this.attach(`${name}_${first}`, first, "battle0_mc", 1), this.attach(`${name}_${second}`, second, "battle1_mc", 2)];

            const holderInFront = this.holders[name + (animation.inFront === "winner" ? "_attack" : "_react")];
            holderInFront.setLayer(this.mc.nextLayer);
        }

        this.battles[0].scaleX = -1;
        this.battles[1].scaleX = 1;
        this.hideClips(0, this.scene.mode === MODE_SENSEI ? BELT_PARTS : SENSEI_PARTS);
        this.hideClips(1, SENSEI_PARTS);
        this.frameCount = 1;
        const length = this.getAnimationLength();
        this.mc.onEnterFrame = animation.loops ? null : () => this.onBattleEnterFrame(name, length);
    }

    getAnimationLength() {
        return Math.min(...this.battles.map((battle) => battle.child("body_mc").totalFrames));
    }

    attach(file, exportName, name, depth) {
        const clip = this.holders[file].attach(exportName, name, depth);
        clip.x = RING_CENTER.x;
        clip.y = RING_CENTER.y;

        return clip;
    }

    hideClips(seat, names) {
        for(const name of names) {
            const clip = this.battles[seat].child(name);
            if(clip != null) {
                clip.visible = false;
            }
        }
    }

    setColor(player) {
        const battle = this.battles[player.seat];
        for(const part of BODY_PARTS) {
            battle.child(part).setTint(player.color);
        }

        for(const child of battle.children) {
            if(movieNames.sprites.extraBodyParts.includes(child.sprite)) {
                child.setTint(player.color);
            }
        }
    }

    setBeltColor(player) {
        if(player.rank === 0) {
            this.hideClips(player.seat, BELT_PARTS);
            return;
        }

        this.battles[player.seat].child("belt_mc").setTint(BELT_COLOURS[player.rank]);
    }

    onBattleEnterFrame(name, length) {
        this.frameCount++;
        if(this.frameCount < length) {
            return;
        }

        for(const battle of this.battles) {
            for(const child of battle?.children ?? []) {
                child.stop();
            }
        }

        this.mc.onEnterFrame = null;
        this.onDone(name);
    }
}
