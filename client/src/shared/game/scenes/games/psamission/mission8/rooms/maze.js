import { Mission8Room } from "../mission8Room.js";

const TURNS = 6;
const WRONG_TURNS_ALLOWED = 4;

class TunnelRoom extends Mission8Room {
    turn(direction) {
        const { mazeChoices, mazePath } = this.state;
        mazeChoices.push(direction);
        const firstMistake = mazeChoices.findIndex((choice, idx) => choice !== mazePath[idx]);
        if(firstMistake >= 0 && mazeChoices.length > firstMistake + WRONG_TURNS_ALLOWED) {
            this.game.goToRoom("mazebegin", -210);
            return;
        }

        if(firstMistake < 0 && mazeChoices.length === TURNS) {
            this.game.goToRoom("uggift");
            return;
        }

        this.enterNextTunnel(-1590);
    }

    enterNextTunnel(x) {
        if(this.game.curLocation !== "maze") {
            this.game.goToRoom("maze", x);
            return;
        }

        const { cameras } = this.scene;
        this.game.lockControls(true);
        cameras.main.fadeOut(250);
        cameras.main.once("camerafadeoutcomplete", () => {
            this.scrollTo(x);
            this.game.lockControls(false);
            cameras.main.fadeIn(250);
        });
    }
}

export class MazeBeginRoom extends TunnelRoom {
    create() {
        this.width = 2603;
        this.loops = true;
        this.state.mazeChoices = [];

        // mazebeginBackground
        this.add.image(-60, -70, "mazebeginBackground");
        this.add.image(3940, -70, "mazebeginBackgroundPart2");

        const leftTunnel = this.addHitArea(2714, 296, "leftTunnelHit");
        const rightTunnel = this.addHitArea(3461, 296, "rightTunnelHit");
        const dockTunnel = this.addHitArea(856, -10, "dockTunnelHit");

        // All interactive events start here
        this.exitButton(leftTunnel, "up", () => this.turn("left"));
        this.exitButton(rightTunnel, "up", () => this.turn("right"));
        this.exitButton(dockTunnel, "up", () => this.game.goToRoom("dock", -200));
        // All interactive events end here
    }
}

export class MazeRoom extends TunnelRoom {
    create() {
        this.width = 2821;
        this.loops = true;

        // mazeBackground
        this.add.image(-116, -142, "mazeBackground");
        this.add.image(3884, -142, "mazeBackgroundPart2");

        const backTunnel = this.addHitArea(1079, 57, "backTunnelHit");
        const leftTunnel = this.addHitArea(3264, 118, "leftTunnelHit");
        const rightTunnel = this.addHitArea(4010, 118, "rightTunnelHit");

        // All interactive events start here
        this.exitButton(leftTunnel, "up", () => this.turn("left"));
        this.exitButton(rightTunnel, "up", () => this.turn("right"));
        this.exitButton(backTunnel, "up", () => this.goBack());
        // All interactive events end here
    }

    goBack() {
        this.state.mazeChoices.pop();
        if(this.state.mazeChoices.length === 0) {
            this.game.goToRoom("mazebegin", -210);
            return;
        }

        this.enterNextTunnel(-290);
    }
}
