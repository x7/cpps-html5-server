import Phaser from "phaser";
import { currentFrame } from "../../missionLayer.js";
import { PuzzleRoom } from "../mission10Room.js";

const POUR_SPEED = 0.5;
const LAST_NOTE = 7;
const BIGGEST_TILT = 15;

export class BeakersRoom extends PuzzleRoom {
    create() {
        this.width = 760;
        this.still = true;

        // beakersBackground
        this.add.image(-102, -18, "beakersBackground");

        // bottle
        const bottle = this.add.sprite(238, 758, "bottle/0001");

        this.beakers = [
            this.addBeaker(398, 485, 8, 1.37, 138, 83),
            this.addBeaker(818, 553, 5, 1, 105, 61),
            this.addBeaker(1195, 614, 3, 0.67, 69, 44)
        ];

        // snow
        this.add.image(91, 619, "snow");

        // note
        const note = this.add.sprite(580, 50, "note/0001");

        // leftExit
        const leftExit = this.addHitArea(0, 0, "leftExitHit", false);

        // rightExit
        const rightExit = this.addHitArea(1380, 0, "rightExitHit", false);
        this.addDropArea((pointer) => this.useHeldBeaker(pointer));

        // Setting all interactives sprites starts here
        this.makeClickable(bottle);
        this.makeClickable(note);
        // Setting all interactives sprites ends here

        // All interactive events start here
        bottle.on("pointerdown", () => {
            note.visible = !note.visible;
            this.goto(bottle, note.visible ? 2 : 1);
        });

        note.on("pointerdown", () => this.goto(note, Math.min(currentFrame(note) + 1, LAST_NOTE)));
        for(const beaker of this.beakers) {
            beaker.glass.on("pointerdown", () => this.pickUp(beaker));
        }

        this.closeUpExits([leftExit, rightExit], () => {
            this.state.leaveBeakers = true;
            this.leave("beach", -2060);
        });
        // All interactive events end here

        note.visible = false;
        const [biggest] = this.beakers;
        biggest.target = 8;
    }

    enter() {
        super.enter();
        this.playSound("pour", 1, 50);
    }

    addBeaker(x, y, size, scale, middleX, middleY) {
        const holder = this.addContainer(x, y);
        this.target = holder;

        // beakerBack
        this.add.image(-middleX, -middleY, `beaker${size}`);

        // amount
        const amount = this.addText(-120, Math.round(52 * scale), "0", { font: "BurbankBigRegularBlack", size: 72, align: "center", width: 240 });

        // liquid
        const liquid = this.addLoop(0, 0, "liquid", 48);
        liquid.setScale(scale);
        liquid.alpha = 0.7;

        // liquidMask
        const liquidMask = this.add.image(-98 * scale, -65 * scale, "liquidMask");
        liquidMask.setScale(scale);
        liquidMask.visible = false;
        liquid.enableFilters();
        liquid.filters.external.addMask(liquidMask);

        // glass
        const glass = this.add.image(-middleX - 2, -middleY - 3, `glass${size}`);
        glass.setInteractive({ useHandCursor: true });
        this.target = null;

        const beaker = { holder: holder, liquid: liquid, glass: glass, label: amount, homeX: x, homeY: y, size: size, scale: scale, amount: 0, target: 0 };
        this.showAmount(beaker);

        return beaker;
    }

    isPouring() {
        return this.beakers.some((beaker) => beaker.amount !== beaker.target);
    }

    pickUp(beaker) {
        if(this.state.beakerPuzzleSolved || this.isPouring()) {
            return;
        }

        this.container.bringToTop(beaker.holder);
        this.hold(beaker);
    }

    useHeldBeaker(pointer) {
        const { held } = this;
        if(held == null || this.isPouring()) {
            return;
        }

        const nearest = this.findNearest(pointer);
        if(nearest !== held && this.overlaps(held, nearest, pointer)) {
            this.pour(held, nearest);
            return;
        }

        this.putBack(held);
        this.held = null;
        this.playSound("setDown", 1, 50);
    }

    findNearest({ x, y }) {
        const distances = this.beakers.map(({ homeX, homeY }) => Phaser.Math.Distance.Between(x, y, homeX, homeY));

        return this.beakers[distances.indexOf(Math.min(...distances))];
    }

    overlaps(held, beaker, { x, y }) {
        const reach = 100 * (held.scale + beaker.scale);

        return Math.abs(x - beaker.homeX) < reach && Math.abs(y - beaker.homeY) < reach;
    }

    putBack(beaker) {
        beaker.holder.setPosition(beaker.homeX, beaker.homeY).setAngle(0);
    }

    pour(held, other) {
        const room = other.size - other.amount;
        const [from, to] = room > 0 && held.amount > 0 ? [held, other] : [other, held];
        const moved = Math.min(from.amount, to.size - to.amount);
        if(moved === 0) {
            return;
        }

        from.target = from.amount - moved;
        to.target = to.amount + moved;
        this.playSound("pour", 1, 50);
    }

    tick(pointer) {
        const pouring = this.beakers.filter((beaker) => beaker.amount !== beaker.target);
        for(const beaker of pouring) {
            beaker.amount += POUR_SPEED * Math.sign(beaker.target - beaker.amount);
            this.showAmount(beaker);
        }

        if(this.held != null) {
            this.moveHeld(this.held.holder, pointer);
        }

        if(pouring.length > 0 && !this.isPouring()) {
            this.checkSolved();
        }
    }

    moveHeld(holder, { x, y }) {
        const aim = Phaser.Math.RadToDeg(Math.atan2(y - 100 - holder.y, x - holder.x)) + 90;
        const tilt = holder.angle + (aim - holder.angle) / 3;
        holder.setAngle(Phaser.Math.Clamp(tilt, -BIGGEST_TILT, BIGGEST_TILT));
        holder.setPosition(x, y);
    }

    showAmount({ liquid, label, size, scale, amount }) {
        const surface = amount === 0 ? 40 : -(150 / size * amount + 50);
        label.setText(String(Math.floor(amount)));
        liquid.visible = amount > 0;
        liquid.setPosition(-98 * scale, (surface + 104) * scale);
    }

    checkSolved() {
        const [biggest, middle, smallest] = this.beakers;
        if(biggest.amount !== 4 || middle.amount !== 4 || smallest.amount !== 0) {
            return;
        }

        this.held = null;
        this.beakers.forEach((beaker) => this.putBack(beaker));
        this.state.beakerPuzzleSolved = true;
        this.state.leaveBeakers = true;
        this.showMessage("beakers", "message1");
        this.leaveSolved(2000, "beach", -2060);
    }
}
