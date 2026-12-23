import Phaser from "phaser";
import { PuzzleRoom } from "../mission10Room.js";

const PEG_RADIUS = 37.5;
const START_RADIUS = 56;
const FLOOR = 932;
const START_Y = 673;
const SHAKE_TICKS = 7;

export class GearboxRoom extends PuzzleRoom {
    create() {
        this.width = 760;
        this.still = true;

        // gearboxBackground
        this.add.image(30, -27, "gearboxBackground");

        // machine
        this.add.image(103, -12, "machine");

        // dial1
        this.addLoop(110, 520, "dial1", 5);

        // dial2
        this.addLoop(109, 655, "dial2", 5);

        // threadHolder
        this.add.image(1180, 55, "threadHolder");

        // gearThread
        const gearThread = this.addLoop(1245, -29, "gearThread", 6);

        // gearboxFront
        this.add.image(-22, -27, "gearboxFront");

        const leftExitButton = this.addHitArea(0, 0, "leftExitButtonHit");
        const rightExitButton = this.addHitArea(1380, 0, "rightExitButtonHit");

        // Creating animations starts here
        this.createSequence("gearThread", 1, 6, { repeat: -1 });
        // Creating animations ends here

        this.pegBoard = this.addContainer(30, -27);
        const board = this.addContainer(30, -27);
        this.target = board;
        const startGear = this.addGear("smallGear", "smallShade", 273, START_Y, START_RADIUS);
        const endGear = this.addGear("smallGear", "smallShade", 1243, 126, START_RADIUS);
        this.gears = [
            this.addGear("gear1/0001", "shade1", 0, 0, 94, -74, -17),
            this.addGear("gear2/0001", "shade2", 0, 0, 112.5, -69, -22),
            this.addGear("gear3/0001", "shade3", 0, 0, 131, -66, -25),
            this.addGear("gear4/0001", "shade4", 0, 0, 150, -62, -29),
            this.addGear("gear5/0001", "shade5", 0, 0, 169, -59, -32)
        ];
        this.target = null;
        this.addDropArea(() => this.dropHeldGear());

        startGear.turning = 1;
        this.board = board;
        this.gearThread = gearThread;
        this.startGear = startGear;
        this.endGear = endGear;
        this.allGears = [startGear, ...this.gears, endGear];
        this.pegs = this.placeGears();
        this.gears.forEach((gear) => this.dropOnFloor(gear));

        // Setting all interactives sprites starts here
        this.gears.forEach((gear) => this.makeClickable(gear.image));
        // Setting all interactives sprites ends here

        // All interactive events start here
        this.gears.forEach((gear) => gear.image.on("pointerdown", () => this.pickUp(gear)));
        this.closeUpExits([leftExitButton, rightExitButton], () => this.leave("nightclub", -1920));
        // All interactive events end here
    }

    addGear(frame, shade, x, y, radius, highAngle, lowAngle) {
        // gear
        const image = this.add.sprite(x, y, frame).setOrigin(0.5);

        // gearShade
        const shading = this.add.image(x, y, shade).setOrigin(0.5);

        return { image: image, shading: shading, radius: radius, angles: [highAngle, lowAngle], turning: 0, shake: 0, falling: false, speed: 0, peg: null };
    }

    placeGears() {
        const { startGear, endGear } = this;
        const left = [...this.gears];
        const side = Phaser.Math.Between(0, 1);
        const pickRandom = () => left.splice(Phaser.Math.Between(0, left.length - 1), 1)[0];

        const first = pickRandom();
        this.placeBeside(first, startGear, first.angles[side]);
        const last = pickRandom();
        this.placeBeside(last, endGear, 180 + last.angles[side]);
        const middle = left.pop();
        middle.image.setPosition((startGear.image.x + endGear.image.x) / 2, (startGear.image.y + endGear.image.y) / 2);
        const second = pickRandom();
        this.placeBetween(second, first, middle, -90);
        const fourth = pickRandom();
        this.placeBetween(fourth, last, middle, 90);

        return [first, second, middle, fourth, last].map((gear) => this.addPeg(gear));
    }

    placeBeside(gear, neighbour, degrees) {
        const angle = Phaser.Math.DegToRad(degrees);
        const reach = neighbour.radius + gear.radius;
        gear.image.setPosition(neighbour.image.x + Math.cos(angle) * reach, neighbour.image.y + Math.sin(angle) * reach);
    }

    placeBetween(gear, neighbour, middle, degrees) {
        const reach = Math.round(gear.radius + middle.radius);
        let angle = degrees;
        this.placeBeside(gear, neighbour, angle);
        while(this.distance(gear, middle) > reach && angle < degrees + 180) {
            angle++;
            this.placeBeside(gear, neighbour, angle);
        }
    }

    addPeg(gear) {
        this.target = this.pegBoard;

        // peg
        const image = this.add.image(gear.image.x, gear.image.y, "peg");
        image.setDisplayOrigin(42, 42);
        this.target = null;

        return { image: image, radius: PEG_RADIUS, owner: gear };
    }

    distance(one, other) {
        return Phaser.Math.Distance.BetweenPoints(one.image, other.image);
    }

    dropOnFloor(gear) {
        this.goto(gear.image, 2);
        gear.shading.visible = false;
        gear.image.setPosition(Phaser.Math.Between(300, 1244), this.floorOf(gear)).setAngle(0);
    }

    floorOf({ image }) {
        return FLOOR - image.height / 2;
    }

    isBusy() {
        return this.isSolved() || this.gears.some(({ shake }) => shake > 0);
    }

    dropHeldGear() {
        if(this.held == null || this.isBusy()) {
            return;
        }

        this.letGo(this.held);
        this.turnGears();
    }

    pickUp(gear) {
        if(this.isBusy()) {
            return;
        }

        this.hold(gear);
        gear.peg = null;
        gear.falling = false;
        this.goto(gear.image, 1);
        gear.image.setAngle(0);
        gear.shading.visible = true;
        this.board.bringToTop(gear.image);
        this.board.bringToTop(gear.shading);
        this.turnGears();
    }

    letGo(gear) {
        const [peg, ...others] = this.touching(gear, this.pegs);
        if(gear.image.y >= START_Y || (peg == null && this.touching(gear, this.hungGears()).length === 0)) {
            this.startFalling(gear);
            return;
        }

        if(peg == null || others.length > 0 || this.distance(gear, peg) > PEG_RADIUS * 2) {
            this.startFalling(gear);
            return;
        }

        gear.image.setPosition(peg.image.x, peg.image.y);
        const blocking = this.touching(gear, this.hungGears());
        if(blocking.length > 0) {
            blocking.forEach((other) => this.startShaking(other));
            return;
        }

        if(this.touching(gear, this.pegs).length > 1) {
            this.startFalling(gear);
            return;
        }

        gear.peg = peg;
        this.held = null;
        this.playSound("placeGear", 1, 50);
    }

    hungGears() {
        return this.allGears.filter((gear) => gear.image.y <= START_Y);
    }

    touching(gear, others) {
        return others.filter((other) => other !== gear && this.distance(gear, other) + 6 < gear.radius + other.radius);
    }

    startFalling(gear) {
        gear.falling = true;
        gear.speed = 0;
        this.held = null;
    }

    startShaking(gear) {
        gear.shake = SHAKE_TICKS;
        gear.homeX = gear.image.x;
        gear.homeY = gear.image.y;
    }

    isSolved() {
        return this.pegs.every((peg) => peg.owner.peg === peg);
    }

    turnGears() {
        let isTurning = true;
        this.gears.forEach((gear) => {
            gear.turning = 0;
        });

        this.pegs.forEach((peg, idx) => {
            isTurning = isTurning && peg.owner.peg === peg;
            if(isTurning) {
                peg.owner.turning = idx % 2 === 0 ? -1 : 1;
            }
        });

        this.endGear.turning = isTurning ? 1 : 0;
        if(isTurning) {
            this.finish();
        }
    }

    finish() {
        const { state } = this;
        this.play(this.gearThread, 1);
        state.gearFixed = true;
        state.gearOpen = false;
        state.liftCage = true;
        this.leaveSolved(500, "nightclub", -1920);
    }

    tick(pointer) {
        if(this.held != null) {
            this.held.image.setPosition(pointer.x - this.board.x, pointer.y - this.board.y - PEG_RADIUS * 2);
        }

        this.allGears.forEach((gear) => this.moveGear(gear));
    }

    moveGear(gear) {
        const { image, shading, radius, turning } = gear;
        image.angle += turning * 336 / radius;
        if(gear.shake > 0) {
            this.shakeGear(gear);
        }

        if(gear.falling) {
            this.fall(gear);
        }

        shading.setPosition(image.x, image.y);
    }

    shakeGear(gear) {
        gear.shake--;
        if(gear.shake === 0) {
            gear.image.setPosition(gear.homeX, gear.homeY);
            return;
        }

        gear.image.setPosition(gear.homeX + Phaser.Math.Between(-10, 10) * 2, gear.homeY + Phaser.Math.Between(-10, 10) * 2);
    }

    fall(gear) {
        const { image } = gear;
        if(image.y >= START_Y) {
            this.goto(image, 2);
            gear.shading.visible = false;
        }

        if(image.y + gear.speed < this.floorOf(gear)) {
            image.y += gear.speed;
            gear.speed += 6;

            return;
        }

        this.goto(image, 2);
        gear.shading.visible = false;
        image.y = this.floorOf(gear);
        gear.falling = false;
    }
}
