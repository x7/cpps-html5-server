import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export function enterNextMaze(game) {
    const { state } = game;
    const maze = state.mazePath[state.mazeRoomNum];
    state.mazeRoomNum++;
    game.goToRoom(`maze0${maze}`);
}

class MazeRoom extends MissionRoom {
    enter() {
        super.enter();
        this.game.scrollable = false;
        this.game.invOn = false;
        this.game.shell.map.setVisible(false);
    }

    addTrails(rightTrail, ...wrongTrails) {
        this.exitButton(rightTrail, "up", () => this.goOn());
        for(const trail of wrongTrails) {
            this.exitButton(trail, "up", () => {
                this.state.mazeRoomNum = 0;
                this.game.goToRoom("fallanimation");
            });
        }
    }

    goOn() {
        if(this.state.mazeRoomNum === 5) {
            this.game.goToRoom("cliff");
            return;
        }

        enterNextMaze(this.game);
    }
}

export class Maze1Room extends MazeRoom {
    create() {
        // maze01Background
        this.add.image(0, 0, "maze01Background");

        const rightTrail = this.addHitArea(676, 261, "rightTrailHit");
        const wrongTrail = this.addHitArea(1192, 273, "wrongTrailHit");
        const wrongTrail2 = this.addHitArea(212, 273, "wrongTrail2Hit");

        this.addTrails(rightTrail, wrongTrail, wrongTrail2);
    }
}

export class Maze2Room extends MazeRoom {
    create() {
        // maze02Background
        this.add.image(-39, 0, "maze02Background");

        const rightTrail = this.addHitArea(238, 259, "rightTrailHit");
        const wrongTrail = this.addHitArea(1192, 273, "wrongTrailHit");
        const wrongTrail2 = this.addHitArea(724, 257, "wrongTrail2Hit");

        this.addTrails(rightTrail, wrongTrail, wrongTrail2);
    }
}

export class Maze3Room extends MazeRoom {
    create() {
        // maze03Background
        this.add.image(0, 0, "maze03Background");

        const rightTrail = this.addHitArea(1183, 257, "rightTrailHit");
        const wrongTrail = this.addHitArea(240, 263, "wrongTrailHit");
        const wrongTrail2 = this.addHitArea(700, 257, "wrongTrail2Hit");

        this.addTrails(rightTrail, wrongTrail, wrongTrail2);
    }
}

export class Maze4Room extends MazeRoom {
    create() {
        // maze04Background
        this.add.image(-39, 0, "maze04Background");

        const rightTrail = this.addHitArea(635, 237, "rightTrailHit");
        const wrongTrail = this.addHitArea(226, 263, "wrongTrailHit");
        const wrongTrail2 = this.addHitArea(1166, 263, "wrongTrail2Hit");

        this.addTrails(rightTrail, wrongTrail, wrongTrail2);
    }
}

export class Maze5Room extends MazeRoom {
    create() {
        // maze05Background
        this.add.image(0, 0, "maze05Background");

        const rightTrail = this.addHitArea(1163, 227, "rightTrailHit");
        const wrongTrail = this.addHitArea(226, 263, "wrongTrailHit");
        const wrongTrail2 = this.addHitArea(656, 247, "wrongTrail2Hit");

        this.addTrails(rightTrail, wrongTrail, wrongTrail2);
    }
}

export class CliffRoom extends MissionRoom {
    create() {
        this.still = true;

        // cliffBackground
        this.add.image(0, 0, "cliffBackground");

        const ledgeButton = this.addHitArea(579, 266, "ledgeButtonHit");
        const rightExit = this.addHitArea(1340, 621, "rightExitHit", false);
        const leftExit = this.addHitArea(1, 654, "leftExitHit", false);
        const cliffButton = this.addHitArea(1195, 464, "cliffButtonHit");
        const cliffButton2 = this.addHitArea(371, 327, "cliffButton2Hit");

        // All interactive events start here
        ledgeButton.on("pointerup", () => this.lookOverLedge());
        cliffButton.on("pointerup", () => this.showMessage("cliff", "message6"));
        cliffButton2.on("pointerup", () => this.showMessage("cliff", "message6"));
        this.closeUpExits([leftExit, rightExit], () => {
            this.state.mazeRoomNum = 0;
            this.game.goToRoom("mountain", -50);
        });
        // All interactive events end here
    }

    enter() {
        super.enter();
        this.game.shell.map.setVisible(true);
        this.playSound("wind", 999);
    }

    lookOverLedge() {
        this.heldAction("cliff", {
            [ITEMS.nothing]: "message1",
            [ITEMS.fishingRod]: "message2",
            [ITEMS.rope]: "message3",
            [ITEMS.shooterWithRod]: "message4",
            [ITEMS.shooterWithRope]: () => this.game.goToRoom("minigame")
        }, "message5");
    }
}

export class FallAnimationRoom extends MissionRoom {
    create() {
        this.still = true;
        this.frame = 1;

        // fallanimationBackground
        this.add.image(-11, 3, "fallanimationBackground");

        // penguin
        const penguin = this.add.sprite(-250, -122, "penguin/0001");

        this.penguin = penguin;
        penguin.visible = false;
    }

    enter() {
        super.enter();
        this.game.lockControls(true);
        this.game.shell.map.setVisible(false);
        this.showMessage("fall_animation", "message1");
    }

    tick() {
        this.frame++;
        const falling = this.frame >= 24 && this.frame <= 72;
        this.penguin.visible = falling;
        if(falling) {
            this.goto(this.penguin, this.frame - 23);
        }

        const sounds = { 30: "slide", 42: "tumble", 61: "landing" };
        if(sounds[this.frame] != null) {
            this.playSound(sounds[this.frame]);
        }

        if(this.frame === 137) {
            this.game.shell.map.setVisible(true);
            this.game.lockControls(false);
            this.game.goToRoom("skivillage", -750);
        }
    }
}
