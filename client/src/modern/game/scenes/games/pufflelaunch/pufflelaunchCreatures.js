import { squashPush } from "./pufflelaunchBoxes.js";
import { inBox, restart } from "./pufflelaunchClips.js";
import { GameplayObstacle } from "./pufflelaunchObstacles.js";
import { findAngle, findDistance, isNumber, motionX, motionY, spring } from "./pufflelaunchPhysics.js";

const STACKED_BOXES = [
    { number: 1, halfWidth: 59, halfHeight: 48 },
    { number: 2, halfWidth: 50, halfHeight: 41 },
    { number: 3, halfWidth: 41, halfHeight: 34 },
    { number: 4, halfWidth: 33, halfHeight: 28 },
    { number: 5, halfWidth: 24, halfHeight: 22 }
];
const STACKED_BOX_SPACING = 150;

const NEXT_STATES = {
    still1: "still2",
    still2: "still3",
    still3: "expire"
};

const BOUNCE_BY_AGE = {
    still1: { x: -1.1, y: -2 },
    still2: { x: -0.9, y: -1.7 },
    still3: { x: -0.7, y: -1.3 }
};

const DRAGON_PARTS = [
    { area: "c1", halfWidth: 186, halfHeight: 41, name: "tail2", frames: ["wave"] },
    { area: "c2", halfWidth: 146, halfHeight: 69, name: "tail1", frames: ["bump"] },
    { area: "c3", halfWidth: 242, halfHeight: 113, name: "torso", frames: ["bump"] },
    { area: "c4", halfWidth: 188, halfHeight: 139 },
    { area: "c5", halfWidth: 123, halfHeight: 69, name: "neck", frames: ["bump"] },
    { area: "c6", halfWidth: 136, halfHeight: 103, name: "head", frames: ["sleep", "awake"] }
];

export class BabushkaBox extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.boxes = STACKED_BOXES.map((size, position) => ({
            ...size,
            groundX: position * STACKED_BOX_SPACING,
            motionX: 0,
            motionY: 0,
            hittable: position === 0
        }));
        this.elasticMultiplier = 0.95;
        this.elasticMultiplierDefault = 0.95;
        this.measure(700, 700);
        this.movie.vars.master = this;
        this.waitN = 0;
    }

    getBox(number) {
        return this.boxes[number - 1];
    }

    getArt(number) {
        return this.movie.child("art.art.b" + number);
    }

    onShow() {
        this.art?.gotoAndStop("gameplay");
        this.getArt(1)?.gotoAndStop("still");
        for(const box of this.boxes.slice(1)) {
            if(box.hittable) {
                this.getArt(box.number)?.gotoAndStop("still");
            }
        }
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen());
        if(this.ready() && this.loose()) {
            for(const box of this.boxes) {
                this.detectBox(box);
            }
        }

        for(const box of this.boxes) {
            this.moveBox(box, speedMod);
        }
    }

    detectBox(box) {
        const art = this.getArt(box.number);
        if(!box.hittable || art == null) {
            return;
        }

        const boxX = this.movie.x + art.x;
        const boxY = this.movie.y + art.y;
        const player = this.player;
        const distance = findDistance(boxX, boxY, player.movie.x, player.movie.y);
        const point = this.playerContact((x, y) => distance < 100 && inBox(x, y, boxX, boxY, box.halfWidth, box.halfHeight));
        if(point == null) {
            return;
        }

        const angle = findAngle(point.x, point.y, boxX, boxY);
        const push = { x: motionX(angle, 20), y: motionY(angle, 20) };
        box.motionX += push.x / 2;
        box.motionY += push.y / 2;

        const squashed = squashPush(push);
        player.motionX = squashed.x * -0.7;
        player.motionY = squashed.y * -1;
        player.motionR = Math.abs(squashed.x) + Math.abs(squashed.y);
        art?.gotoAndStop("bump");
        this.toggleNext(box);
        this.waitN += 1;
    }

    toggleNext(box) {
        const next = this.getBox(box.number + 1);
        if(next == null) {
            this.chainReaction(box.number);
            return;
        }

        this.getArt(next.number)?.gotoAndStop(next.hittable ? "remove" : "appear");
        next.hittable = !next.hittable;
    }

    chainReaction(number) {
        const box = this.getBox(number);
        if(box?.hittable) {
            box.hittable = false;
            this.getArt(number)?.gotoAndStop("dissipate");
        }
    }

    moveBox(box, speedMod) {
        const art = this.getArt(box.number);
        if(art != null) {
            box.motionX += spring(art.x, box.groundX, this.elasticMultiplier * speedMod, 1);
            box.motionY += spring(art.y, 0, this.elasticMultiplier * speedMod, 1);
        }

        box.motionX *= 1 - 0.3 * speedMod;
        box.motionY *= 1 - 0.3 * speedMod;
        if(art != null) {
            art.x += box.motionX * speedMod;
            art.y += box.motionY * speedMod;
        }
    }
}

export class BoxDragon extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.motionX = 0;
        this.motionY = 0;
        this.elasticMultiplier = 0.95;
        this.elasticMultiplierDefault = 0.95;
        this.measure(700, 700);
        this.pullY = 0;
        this.pullX = 0;
        this.flippedX = false;
        this.movie.vars.master = this;
    }

    onShow() {
        this.art?.gotoAndStop("gameplay");
        this.movie.child("art.art.b1")?.gotoAndStop("still");
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen());
        this.motionY += this.pullY;
        this.motionX += this.pullX;
        this.motionX *= 1 - 0.2 * speedMod;
        this.motionY *= 1 - 0.2 * speedMod;
        this.movie.x += this.motionX * speedMod;
        this.movie.y += this.motionY * speedMod;
        if(!this.loose()) {
            return;
        }

        for(const part of DRAGON_PARTS) {
            this.detectPlayer(part);
        }
    }

    // flipped reach check adds art.art._x to y, kept from the original
    partCenter(art, area) {
        const sideX = this.flippedX ? -1 : 1;
        const centerX = this.movie.x + sideX * (art.x + area.x);
        const centerY = this.movie.y + art.y + area.y;
        const reachY = this.flippedX ? this.movie.y + art.x + area.y : centerY;

        return { x: centerX, y: centerY, reachY: reachY };
    }

    detectPlayer(part) {
        const art = this.movie.child("art.art");
        const area = art?.child(part.area);
        if(area == null) {
            return;
        }

        const center = this.partCenter(art, area);
        const player = this.player;
        const distance = findDistance(center.x, center.reachY, player.movie.x, player.movie.y);
        const point = this.playerContact((x, y) => distance < part.halfWidth && inBox(x, y, center.x, center.y, part.halfWidth, part.halfHeight), 3);
        if(point == null) {
            return;
        }

        const angle = findAngle(point.x, point.y, center.x, center.y);
        let pushY = motionY(angle, 20);
        pushY = Math.sign(pushY) * 20;
        pushY -= this.motionY * 1.2;
        player.motionY = pushY * -1;
        player.motionR = Math.abs(pushY);
        this.wiggle(art, part);
    }

    wiggle(art, { name, frames = [] }) {
        for(const frame of frames) {
            art?.child(name)?.gotoAndStop(frame);
        }
    }
}

export class FireBox extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN, startX, startY, timehp, floatX) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.groundX = this.movie.x;
        this.groundY = this.movie.y;
        this.motionX = startX;
        this.motionY = startY;
        if(!isNumber(startX)) {
            this.motionX = 0;
            this.motionY = 0;
        }

        this.movie?.gotoAndStop(settingN);
        this.art?.gotoAndStop("appear");
        this.movie.vars.master = this;
        this.timehpDefault = timehp;
        this.timehp = timehp;
        this.state = "still1";
        this.alive = true;
        this.floatX = floatX;
    }

    updateGameplay(speedMod) {
        if(this.loose() && this.alive === true) {
            this.checkHit();
        }

        this.tickState();
        this.motionY -= 0.2;
        this.motionX -= this.floatX;
        this.motionX *= 1 - 0.02 * speedMod;
        this.motionY *= 1 - 0.02 * speedMod;
        this.movie.x += this.motionX * speedMod;
        this.movie.y += this.motionY * speedMod;
        if(this.state === "expire" && this.distanceToPlayer() < 160) {
            this.player.motionY = -30;
            this.player.motionR = 60;
        }
    }

    checkHit() {
        const distance = this.distanceToPlayer();
        const boxX = this.movie.x;
        const boxY = this.movie.y;
        const point = this.playerContact((x, y) => distance < 60 && inBox(x, y, boxX, boxY, 46, 36));
        if(point == null) {
            return;
        }

        const angle = this.angleFrom(point);
        const scale = this.bounceScale();
        const push = this.bouncePlayer(angle, 20, scale.x, scale.y);
        this.motionX += push.x * 3;
        this.motionY += push.y * 3;

        const player = this.player;
        player.motionR += 30;
        if(player.motionX < 0) {
            player.motionX *= 0.5;
        }

        this.movie.angle = angle - 90;
        restart(this.movie, "art", "still", "explode");
        this.state = "explode";
        this.alive = false;
    }

    // older boxes bounce weaker, only the 48 frame ones age
    bounceScale() {
        const isAging = this.timehpDefault === 48;

        return isAging ? BOUNCE_BY_AGE[this.state] : BOUNCE_BY_AGE.still1;
    }

    tickState() {
        if(this.timehp > 0) {
            this.timehp--;
            return;
        }

        const next = NEXT_STATES[this.state];
        if(next != null) {
            this.state = next;
        }

        if(next === "still2") {
            this.game.fireboxNewest = this;
        }

        if(next === "expire") {
            this.alive = false;
        }

        this.art?.gotoAndStop(this.state);
        this.timehp = this.timehpDefault;
    }
}
