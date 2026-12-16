import { tweenClip } from "./cardjitsuHelper.js";

export class PowerController {
    constructor(engine, sequence, world) {
        this.engine = engine;
        this.sequence = sequence;
        this.mc = world;
        this.pows = [];
        this.slots = { top: [[], [], []], pick: [[], []] };
    }

    get round() {
        return this.engine.round;
    }

    addPower(power) {
        this.pows.push(power);
    }

    each(filter, callback) {
        for(let i = this.pows.length - 1; i >= 0; i--) {
            if(filter(this.pows[i])) {
                callback(this.pows[i]);
            }
        }
    }

    playBeforeJudge() {
        this.sequence.addFunction(() => this.removeUsedBlocks());
        this.showLowestWins();
        this.swapCards();
        this.changeValues();
        this.useLowestWins();
        this.sequence.addDelay(1000);
        this.sequence.addFunction(() => this.removeUsedPowers());
    }

    playAfterJudge() {
        this.discardCards();
        this.showValueChanges();
        this.showBlocks();
    }

    updateLowestWins(update) {
        const power = this.pows.find((entry) => entry.owner === update.owner && entry.pow === update.pow && entry.round === update.round);
        if(power != null) {
            power.receiver = update.receiver;
        }
    }

    getActiveBlock() {
        return this.pows.find((power) => isBlock(power.pow) && power.round === this.round);
    }

    moveFromPick(power, target) {
        this.sequence.addFunction(() => this.createPower(power, { name: "pick", seat: power.owner }));
        this.sequence.addFunction(() => this.movePowerTo(power, target));
        this.sequence.addDelay(1000);
    }

    arrangeBoth(first, second) {
        this.sequence.addFunction(() => this.arrangePowers(first));
        this.sequence.addFunction(() => this.arrangePowers(second));
    }

    showLowestWins() {
        let count = 0;
        this.each((power) => isLowestWins(power.pow) && this.round < power.round, (power) => {
            count++;
            const top = { name: "top", seat: 2 };
            if(count < 2) {
                this.moveFromPick(power, top);
                this.arrangeBoth({ name: "pick", seat: power.owner }, top);
                return;
            }

            this.sequence.addFunction(() => this.createPower(power, { name: "pick", seat: power.owner }));
            this.sequence.addFunction(() => this.movePowerTo(power, top, true));
            this.sequence.addDelay(1000);
            this.sequence.addFunction(() => this.removePower(power));
        });
    }

    swapCards() {
        this.each((power) => isSwap(power.pow), (power) => {
            this.moveFromPick(power, { name: "pick", seat: power.receiver });
            power.used = true;
            this.arrangeBoth({ name: "pick", seat: power.owner }, { name: "pick", seat: power.receiver });
        });
    }

    changeValues() {
        this.each((power) => isValueChange(power.pow) && this.round === power.round, (power) => {
            this.sequence.addFunction(() => this.movePowerTo(power, { name: "pick", seat: power.receiver }));
            this.sequence.addDelay(1000);
            power.used = true;
            this.sequence.addFunction(() => this.arrangePowers({ name: "pick", seat: power.receiver }));
        });
    }

    useLowestWins() {
        this.each((power) => isLowestWins(power.pow) && this.round === power.round, (power) => {
            if(power.receiver === -1) {
                this.sequence.addFunction(() => this.engine.playMovie(power.mc, "poof"));
            }

            if(power.receiver !== -1) {
                this.sequence.addFunction(() => this.movePowerTo(power, { name: "pick", seat: power.receiver }));
            }

            this.sequence.addDelay(1000);
            power.used = true;
            this.arrangeBoth({ name: "top", seat: 2 }, { name: "pick", seat: power.receiver });
        });
    }

    discardCards() {
        this.each((power) => isDiscard(power.pow), (power) => {
            this.moveFromPick(power, { name: "top", seat: power.receiver });
            for(const id of power.rems ?? []) {
                this.sequence.addFunction(() => this.engine.seatMap[power.receiver].discardWinCard(id));
            }

            this.sequence.addDelay(500);
            this.sequence.addFunction(() => this.removePower(power));
            this.arrangeBoth({ name: "pick", seat: power.owner }, { name: "top", seat: power.receiver });
        });
    }

    showValueChanges() {
        this.each((power) => isValueChange(power.pow) && this.round < power.round, (power) => {
            this.moveFromPick(power, { name: "top", seat: power.receiver });
            this.arrangeBoth({ name: "pick", seat: power.owner }, { name: "top", seat: power.receiver });
        });
    }

    showBlocks() {
        this.each((power) => isBlock(power.pow) && this.round < power.round, (power) => {
            this.moveFromPick(power, { name: "top", seat: power.receiver });
            this.arrangeBoth({ name: "pick", seat: power.owner }, { name: "top", seat: power.receiver });
        });
    }

    createPower(power, target) {
        const depth = this.mc.nextLayer;
        const position = this.getNextSpot(target, false);
        power.mc = this.mc.attach("power", "pow_" + depth, depth);
        power.mc.setPosition(position.x, position.y);
        power.mc.gotoAndStop(power.pow);
        power.loc = target;
        this.slotsOf(target).push(power);
    }

    movePowerTo(power, target, last) {
        const position = this.getNextSpot(target, last);
        if(position != null) {
            tweenClip(this.engine.scene, power.mc, 1, { x: position.x, y: position.y });
        }

        this.removeFromSlot(power, power.loc);
        power.loc = target;
        this.slotsOf(target).push(power);
    }

    removePower(power) {
        const index = this.pows.indexOf(power);
        if(index < 0) {
            return;
        }

        power.mc?.tween?.stop();
        power.mc.remove();
        this.pows.splice(index, 1);
        if(power.loc == null) {
            return;
        }

        this.removeFromSlot(power, power.loc);
        this.arrangePowers(power.loc);
    }

    removeUsedPowers() {
        this.each((power) => power.used === true, (power) => this.removePower(power));
    }

    removeUsedBlocks() {
        this.each((power) => isBlock(power.pow) && this.round === power.round, (power) => this.removePower(power));
    }

    slotsOf(target) {
        return this.slots[target.name][target.seat];
    }

    getNextSpot(target, last) {
        const length = this.slotsOf(target).length;
        if(!last) {
            return getSpot(target, length);
        }

        if(length === 0) {
            return null;
        }

        return getSpot(target, length - 1);
    }

    removeFromSlot(power, target) {
        const list = this.slotsOf(target);
        for(let i = list.length - 1; i >= 0; i--) {
            if(list[i] === power) {
                list.splice(i, 1);
            }
        }
    }

    arrangePowers(target) {
        if(target.seat == null || target.seat < 0) {
            return;
        }

        this.slotsOf(target).forEach((power, index) => {
            const position = getSpot(target, index);
            tweenClip(this.engine.scene, power.mc, 0.25, { x: position.x, y: position.y });
        });
    }
}

function getSpot({ name, seat }, index) {
    if(name === "pick") {
        return { x: seat === 0 ? 250 : 450, y: 110 - index * 40 };
    }

    if(seat === 2) {
        return { x: 358, y: 60 + index * 40 };
    }

    return { x: seat === 0 ? 205 : 475, y: 35 + index * 40 };
}

function isLowestWins(type) {
    return type === 1;
}

function isValueChange(type) {
    return type === 2 || type === 3;
}

function isDiscard(type) {
    const discardsOne = type >= 4 && type <= 12;
    const discardsColour = type >= 19 && type <= 24;

    return discardsOne || discardsColour;
}

function isBlock(type) {
    return getBlockedElement(type) != null;
}

export function getBlockedElement(type) {
    const blockedElements = { 13: "s", 14: "f", 15: "w" };

    return blockedElements[type];
}

function isSwap(type) {
    return type >= 16 && type <= 18;
}

export function startsNextRound(type) {
    return isLowestWins(type) || isValueChange(type) || isBlock(type);
}
