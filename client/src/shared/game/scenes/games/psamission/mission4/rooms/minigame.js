import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";

export class MiniGameRoom extends MissionRoom {
    create() {
        this.still = true;
        this.saved = 0;
        this.hit = false;
        this.throwing = false;
        this.sticksBroke = false;
        this.rockFell = false;
        this.gameOn = false;
        this.starting = true;
        this.view = { y: -440, duration: 80, move: false };
        this.ring = { x: 429.6, y: 25, duration: 15, move: false };
        this.startMove(this.view, 0);

        // minigameBackground
        const minigameBackground = this.add.image(-57, -48, "minigameBackground");

        // cliffSide
        this.add.image(-4, -12, "cliffSide");

        // rock
        const rock = this.add.sprite(-5, 573, "rock/0001");

        // ledge3
        const ledge3 = this.add.sprite(459, 1133, "ledge3/0001");

        // ledge2
        const ledge2 = this.add.sprite(791, 977, "ledge2/0001");

        // ledge1
        const ledge1 = this.add.sprite(1183, 744, "ledge1/0001");

        // branch
        const branch = this.add.sprite(571, 551, "branch/0001");

        // sticks
        const sticks = this.add.sprite(911, 264, "sticks/0001");

        // rope
        const rope = this.add.sprite(762, -4, "rope/0001");

        // perserver
        const perserver = this.add.sprite(808, 43, "perserver/0001");

        // complete
        const complete = this.add.sprite(595, 365, "complete/0001");

        // Creating animations starts here
        this.createAnimation("rock/0002", 9);
        this.createAnimation("rock/0003", 9);
        this.createAnimation("rock/0006", 82);
        this.createAnimation("rock/0007", 82);
        this.createAnimation("rock/0008", 82);
        this.createAnimation("ledge3/0001", 8);
        this.createAnimation("ledge3/0019", 8);
        this.createAnimation("ledge2/0001", 8);
        this.createAnimation("ledge1/0001", 8);
        this.createAnimation("branch/0001", 8);
        this.createAnimation("perserver/0002", 60);
        this.createAnimation("perserver/0003", 60);
        this.createAnimation("perserver/0004", 60);
        this.createAnimation("perserver/0005", 60);
        this.createSequence("ledge3", 2, 19);
        this.createAnimation("rock/0004", 23, 0);
        this.createAnimation("sticks/0002", 10, 0);
        // Creating animations ends here

        this.background = minigameBackground;
        this.rock = rock;
        this.ledge1 = ledge1;
        this.ledge2 = ledge2;
        this.ledge3 = ledge3;
        this.branch = branch;
        this.sticks = sticks;
        this.rope = rope;
        this.perserver = perserver;
        this.complete = complete;
        this.onLoopFrame(rock, 4, 12, () => {
            this.view.y = 0;
            this.startMove(this.view, -400);
            this.view.move = true;
        });

        this.onLoopFrame(rock, 4, 20, () => {
            this.play(ledge3, 2, () => {
                this.rockFell = true;
            });
        });

        this.onLoopFrame(rock, 4, 21, () => this.playSound("shoot"));
        this.onLoopFrame(rock, 4, 23, () => this.goto(rock, 8));
        this.onLoopFrame(sticks, 2, 2, () => this.playSound("sticksBreak"));
        for(const ledge of [rock, ledge1, ledge2, ledge3, branch]) {
            this.goto(ledge, 1);
        }

        // All interactive events start here
        minigameBackground.setInteractive();
        minigameBackground.on("pointerdown", () => this.throwRing());
        // All interactive events end here
    }

    enter() {
        super.enter();
        this.game.invOn = false;
        this.game.codeOn = false;
        this.playSound("wind", 999);
        this.game.shell.map.setVisible(false);
        this.game.shell.cursor.itemArt.visible = false;
        this.moveViewIn(1000);
    }

    moveViewIn(delay) {
        this.scene.time.delayedCall(delay, () => {
            this.view.move = true;
        });
    }

    startMove(thing, target) {
        thing.time = 0;
        thing.from = thing.y;
        thing.change = target - thing.y;
    }

    moveRing(target) {
        this.startMove(this.ring, target);
        this.ring.move = true;
    }

    throwRing() {
        if(!this.throwing && this.gameOn) {
            this.pickThrow();
        }

        this.throwing = true;
    }

    pickThrow() {
        if(this.saved === 0) {
            this.moveRing(240);
        }

        if(this.saved === 1) {
            this.startMove(this.view, -160);
            this.moveRing(380);
        }

        if(this.saved === 2) {
            this.startMove(this.view, -260);
            this.moveRing(400);
        }

        if(this.saved === 3) {
            this.startMove(this.view, this.rockFell ? -395 : -380);
            this.moveRing(this.rockFell ? 380 : 440);
        }
    }

    tick() {
        const { view, ring } = this;
        if(ring.y > (this.saved === 3 ? 100 : 240)) {
            view.move = true;
        }

        this.followMouse();
        this.checkBranch();
        this.checkLedge1();
        this.checkSticks();
        this.checkLedge2();
        this.checkRock();
        this.checkLedge3();
        this.tickView();
        this.setSpeed();
        if(view.y === 0) {
            this.starting = false;
            this.gameOn = true;
        }

        if(this.saved === 4) {
            this.finishRescue();
        }

        this.tickRing();
        this.draw();
    }

    followMouse() {
        const { ring } = this;
        if(ring.y > 50 || this.saved === 4) {
            return;
        }

        const mouseX = this.scene.input.activePointer.x / 2 - 5;
        const blocked = this.saved >= 1 && !this.sticksBroke;
        ring.x = blocked ? Math.min(mouseX, 530) : mouseX;
    }

    touches(left, top, right, bottom) {
        const { x, y } = this.ring;
        const length = [60, 120, 190, 260, 330][this.saved];

        return x - 30 < right && x + 26 > left && y - 3 < bottom && y + length > top;
    }

    catchPenguin(ringY) {
        this.saved++;
        this.pullUp(ringY);
    }

    losePenguin(ringY) {
        this.saved--;
        this.pullUp(ringY);
    }

    pullUp(ringY) {
        this.goto(this.perserver, this.saved + 1);
        this.ring.y = ringY;
        this.moveRing(25);
    }

    checkBranch() {
        const empty = currentFrame(this.branch) === 2;
        const touching = empty ? this.touches(356, 294, 441, 312) : this.touches(368, 281, 410, 314);
        if(this.hit || !touching) {
            return;
        }

        this.hit = true;
        if(!empty && this.saved < 3) {
            this.catchPenguin([180, 110, 60][this.saved]);
            this.goto(this.branch, 2);
            return;
        }

        if(empty && this.saved >= 1 && this.saved < 3) {
            this.losePenguin(220);
            this.goto(this.branch, 1);
        }
    }

    checkLedge1() {
        const empty = currentFrame(this.ledge1) === 2;
        const touching = empty ? this.touches(602, 424, 640, 457) : this.touches(602, 382, 640, 415);
        if(this.hit || !touching) {
            return;
        }

        this.hit = true;
        if(!empty && this.saved === 1) {
            this.catchPenguin(300);
            this.goto(this.ledge1, 2);
            return;
        }

        if(empty && this.saved >= 2) {
            this.losePenguin(300);
            this.goto(this.ledge1, 1);
        }
    }

    checkSticks() {
        if(this.sticksBroke || !this.touches(573, 149, 708, 176)) {
            return;
        }

        this.sticksBroke = true;
        this.ring.y = 70;
        this.moveRing(25);
        this.goto(this.sticks, 2);
    }

    checkLedge2() {
        const empty = currentFrame(this.ledge2) === 2;
        const touching = empty ? this.touches(394, 537, 444, 565) : this.touches(404, 496, 440, 524);
        if(this.hit || !touching) {
            return;
        }

        this.hit = true;
        if(!empty && this.saved >= 1) {
            this.catchPenguin(415);
            this.goto(this.ledge2, 2);
            return;
        }

        if(empty && this.saved >= 2) {
            this.losePenguin(430);
            this.goto(this.ledge2, 1);
        }
    }

    touchesRock() {
        const frame = currentFrame(this.rock);
        if(frame === 1) {
            return this.touches(1, 322, 88, 372);
        }

        if(frame < 5) {
            return this.touches(5, 282, 92, 332);
        }

        return frame > 5 && this.touches(32, 282, 120, 332);
    }

    checkRock() {
        if(this.hit || !this.touchesRock()) {
            return;
        }

        this.hit = true;
        if(this.saved === 0 || this.rockFell) {
            this.catchPenguin([230, 180, 80, 180][this.saved]);
            this.prevFrame(this.rock);
            return;
        }

        this.losePenguin([0, 238, 230, 180][this.saved]);
        this.nextFrame(this.rock);
    }

    checkLedge3() {
        if(this.hit || currentFrame(this.ledge3) < 19 || !this.touches(261, 615, 295, 648)) {
            return;
        }

        this.hit = true;
        if(this.saved >= 3) {
            this.catchPenguin(360);
            this.nextFrame(this.ledge3);
        }
    }

    tickView() {
        const { view } = this;
        if(!view.move) {
            return;
        }

        this.step(view);
        if(view.time <= view.duration) {
            return;
        }

        if(view.y <= -400 && !this.rockFell && !this.starting) {
            view.y = -399;
            view.move = false;
            this.moveViewIn(2000);
            return;
        }

        view.move = view.y < 0;
        if(view.move) {
            this.startMove(view, 0);
        }
    }

    tickRing() {
        const { ring } = this;
        if(ring.move) {
            this.step(ring);
            if(ring.time > ring.duration) {
                this.moveRing(this.saved === 0 ? 25 : 50);
            }
        }

        this.throwing = ring.y > 51;
        if(!this.throwing) {
            this.hit = false;
        }
    }

    step(thing) {
        const half = thing.time / (thing.duration / 2);
        thing.time++;
        if(half < 1) {
            thing.y = thing.change / 2 * half * half + thing.from;
            return;
        }

        thing.y = -thing.change / 2 * ((half - 1) * (half - 3) - 1) + thing.from;
    }

    setSpeed() {
        if(this.saved === 4) {
            return;
        }

        this.view.duration = this.starting && this.saved === 0 ? 80 : [12, 12, 13, 19][this.saved];
        this.ring.duration = [15, 19, 21, 25][this.saved];
    }

    finishRescue() {
        this.state.penguinsRescued = true;
        this.nextFrame(this.complete);
        const frame = currentFrame(this.complete);
        if(frame === 10) {
            this.showMessage("miniGame", "message1");
        }

        if(frame === 73) {
            this.game.shell.cursor.itemArt.visible = true;
            this.game.shell.map.setVisible(true);
            this.game.goToRoom("mountain", -100);
        }
    }

    draw() {
        const { view, ring } = this;
        view.y = Math.min(view.y, 0);
        this.screen.y = view.y * 2;
        this.background.y = -48 - this.screen.y;
        this.perserver.setPosition(808 + (ring.x - 429.6) * 2, 43 + (ring.y - 25) * 2);
        this.rope.x = (ring.x + 5) * 2;
        this.rope.scaleY = (ring.y + 5) / 7;
    }
}
