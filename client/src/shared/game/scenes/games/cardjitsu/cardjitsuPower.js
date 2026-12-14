import { attachMovie, getNextHighestDepth, gotoAndStop, removeMovieClip, setX, setY } from "./cardjitsuMovie.js";
import { POS_POWER, POWER_SPACER } from "./cardjitsuLayout.js";
import { tweenClip } from "./cardjitsuTween.js";

const MOVE_DURATION = 1;
const ARRANGE_DURATION = 0.25;
const MOVE_MS = MOVE_DURATION * 1000;

function isDiscard(pow) {
    return (pow >= 4 && pow <= 12) || (pow >= 19 && pow <= 24);
}

function isBlock(pow) {
    return pow >= 13 && pow <= 15;
}

function isSwap(pow) {
    return pow >= 16 && pow <= 18;
}

export class PowerController {
    constructor(engine, sequence, mc) {
        this.engine = engine;
        this.seq = sequence;
        this.mc = mc;
        this.pows = [];
        this.slots = { top: [[], [], []], pick: [[], []] };
    }

    get round() {
        return this.engine.round;
    }

    addPow(pow) {
        this.pows.push(pow);
    }

    // walks newest first like the original loops
    each(filter, callback) {
        for(let i = this.pows.length - 1; i >= 0; i--) {
            if(filter(this.pows[i])) {
                callback(this.pows[i]);
            }
        }
    }

    doPowPreJudge() {
        this.seq.addFunction(() => this.removeUsedBlocks());
        this.doPreA();
        this.doE();
        this.doPostB();
        this.doPostA();
        this.seq.addDelay(1000);
        this.seq.addFunction(() => this.gcPowers());
    }

    doPowPostJudge() {
        this.doC();
        this.doPreB();
        this.doD();
    }

    updatePostA(update) {
        const pow = this.pows.find((entry) => entry.owner === update.owner && entry.pow === update.pow && entry.round === update.round);
        if(pow != null) {
            pow.receiver = update.receiver;
        }
    }

    queryD() {
        return this.pows.find((pow) => isBlock(pow.pow) && pow.round === this.round);
    }

    moveFromPick(pow, dest) {
        this.seq.addFunction(() => this.createPower(pow, { name: "pick", seat: pow.owner }));
        this.seq.addFunction(() => this.movePowerTo(pow, dest));
        this.seq.addDelay(MOVE_MS);
    }

    arrangeBoth(first, second) {
        this.seq.addFunction(() => this.arrangePowSlot(first));
        this.seq.addFunction(() => this.arrangePowSlot(second));
    }

    doPreA() {
        let count = 0;
        this.each((pow) => pow.pow === 1 && this.round < pow.round, (pow) => {
            count++;
            const top = { name: "top", seat: 2 };
            if(count < 2) {
                this.moveFromPick(pow, top);
                this.arrangeBoth({ name: "pick", seat: pow.owner }, top);
                return;
            }

            this.seq.addFunction(() => this.createPower(pow, { name: "pick", seat: pow.owner }));
            this.seq.addFunction(() => this.movePowerTo(pow, top, true));
            this.seq.addDelay(MOVE_MS);
            this.seq.addFunction(() => this.removePower(pow));
        });
    }

    doE() {
        this.each((pow) => isSwap(pow.pow), (pow) => {
            this.moveFromPick(pow, { name: "pick", seat: pow.receiver });
            pow.gc = true;
            this.arrangeBoth({ name: "pick", seat: pow.owner }, { name: "pick", seat: pow.receiver });
        });
    }

    doPostB() {
        this.each((pow) => (pow.pow === 2 || pow.pow === 3) && this.round === pow.round, (pow) => {
            this.seq.addFunction(() => this.movePowerTo(pow, { name: "pick", seat: pow.receiver }));
            this.seq.addDelay(MOVE_MS);
            pow.gc = true;
            this.seq.addFunction(() => this.arrangePowSlot({ name: "pick", seat: pow.receiver }));
        });
    }

    doPostA() {
        this.each((pow) => pow.pow === 1 && this.round === pow.round, (pow) => {
            if(pow.receiver === -1) {
                this.seq.addFunction(() => this.engine.playMovie(pow.mc, "poof"));
            }

            if(pow.receiver !== -1) {
                this.seq.addFunction(() => this.movePowerTo(pow, { name: "pick", seat: pow.receiver }));
            }

            this.seq.addDelay(MOVE_MS);
            pow.gc = true;
            this.arrangeBoth({ name: "top", seat: 2 }, { name: "pick", seat: pow.receiver });
        });
    }

    doC() {
        this.each((pow) => isDiscard(pow.pow), (pow) => {
            this.moveFromPick(pow, { name: "top", seat: pow.receiver });
            for(const id of pow.rems ?? []) {
                this.seq.addFunction(() => this.engine.seatMap[pow.receiver].discardWinCard(id));
            }

            this.seq.addDelay(500);
            this.seq.addFunction(() => this.removePower(pow));
            this.arrangeBoth({ name: "pick", seat: pow.owner }, { name: "top", seat: pow.receiver });
        });
    }

    doPreB() {
        this.each((pow) => (pow.pow === 2 || pow.pow === 3) && this.round < pow.round, (pow) => {
            this.moveFromPick(pow, { name: "top", seat: pow.receiver });
            this.arrangeBoth({ name: "pick", seat: pow.owner }, { name: "top", seat: pow.receiver });
        });
    }

    doD() {
        this.each((pow) => isBlock(pow.pow) && this.round < pow.round, (pow) => {
            this.moveFromPick(pow, { name: "top", seat: pow.receiver });
            this.arrangeBoth({ name: "pick", seat: pow.owner }, { name: "top", seat: pow.receiver });
        });
    }

    createPower(pow, dest) {
        const depth = getNextHighestDepth(this.mc);
        const pos = this.getPowSlot(dest, false);
        pow.mc = attachMovie(this.mc, "power", "pow_" + depth, depth);
        setX(pow.mc, pos.x);
        setY(pow.mc, pos.y);
        gotoAndStop(pow.mc, pow.pow);
        pow.loc = dest;
        this.slotsOf(dest).push(pow);
    }

    movePowerTo(pow, dest, last) {
        const pos = this.getPowSlot(dest, last);
        if(pos != null) {
            tweenClip(this.engine.scene, pow.mc, MOVE_DURATION, { x: pos.x, y: pos.y });
        }

        this.removeFromSlot(pow, pow.loc);
        pow.loc = dest;
        this.slotsOf(dest).push(pow);
    }

    removePower(pow) {
        const idx = this.pows.indexOf(pow);
        if(idx < 0) {
            return;
        }

        pow.mc?.tween?.stop();
        removeMovieClip(pow.mc);
        this.pows.splice(idx, 1);
        if(pow.loc == null) {
            return;
        }

        this.removeFromSlot(pow, pow.loc);
        this.arrangePowSlot(pow.loc);
    }

    gcPowers() {
        this.each((pow) => pow.gc === true, (pow) => this.removePower(pow));
    }

    removeUsedBlocks() {
        this.each((pow) => isBlock(pow.pow) && this.round === pow.round, (pow) => this.removePower(pow));
    }

    slotsOf(dest) {
        return this.slots[dest.name][dest.seat];
    }

    slotPos(dest, idx) {
        const base = POS_POWER[dest.name][dest.seat];
        const dir = dest.name === "top" ? 1 : -1;

        return { x: base.x, y: base.y + dir * POWER_SPACER * idx };
    }

    getPowSlot(dest, last) {
        const len = this.slotsOf(dest).length;
        if(!last) {
            return this.slotPos(dest, len);
        }

        if(len === 0) {
            return null;
        }

        return this.slotPos(dest, len - 1);
    }

    removeFromSlot(pow, dest) {
        const list = this.slotsOf(dest);
        for(let i = list.length - 1; i >= 0; i--) {
            if(list[i] === pow) {
                list.splice(i, 1);
            }
        }
    }

    arrangePowSlot(dest) {
        if(dest.seat == null || dest.seat < 0) {
            return;
        }

        this.slotsOf(dest).forEach((pow, idx) => {
            const pos = this.slotPos(dest, idx);
            tweenClip(this.engine.scene, pow.mc, ARRANGE_DURATION, { x: pos.x, y: pos.y });
        });
    }
}
