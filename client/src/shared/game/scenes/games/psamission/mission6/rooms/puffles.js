import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class PufflesRoom extends MissionRoom {
    create() {
        this.width = 2001;

        // pufflesBackground
        this.add.image(-75, -38, "pufflesBackground");
        this.add.image(3925, -38, "pufflesBackgroundPart2");

        const clearingAExit = this.addHitArea(1784, 278, "clearingAExitHit", false);
        const clearingBExit = this.addHitArea(464, 278, "clearingBExitHit", false);
        const outsideCaveExit = this.addHitArea(3153, 278, "outsideCaveExitHit", false);

        // distantDoor
        const distantDoor = this.add.sprite(3002, 281, "distantDoor/0001");

        // hungryPuffle
        const hungryPuffle = this.add.sprite(1633, 329, "hungryPuffle/0001");
        const stick = this.addZone(3343, 691, 346, 105);

        // Creating animations starts here
        this.createAnimation("hungryPuffle/0001", 130);
        this.createSequence("hungryPuffle", 2, 152);
        // Creating animations ends here

        this.soundOnFrames(hungryPuffle, "puffleJump", 2);
        this.soundOnFrames(hungryPuffle, "puffleEat", 8);
        this.soundOnFrames(hungryPuffle, "gulp", 56);
        this.onLoopFrame(hungryPuffle, 1, 73, () => this.playSound("puffleSniff"));
        this.onFrame(hungryPuffle, 151, () => {
            this.state.havePuffle = true;
            this.game.shell.missionLayer.showPuffle(true);
        });

        // Setting all interactives sprites starts here
        this.makeClickable(hungryPuffle);
        // Setting all interactives sprites ends here

        // All interactive events start here
        this.exitButton(clearingAExit, "up", () => this.game.goToRoom("clearinga", -470));
        this.exitButton(clearingBExit, "up", () => this.game.goToRoom("clearingb", -630));
        this.exitButton(outsideCaveExit, "up", () => this.game.goToRoom("outsidecave", -880));
        stick.on("pointerup", () => this.showMessage("wilderness", "message7"));

        hungryPuffle.on("pointerup", () => {
            this.heldAction("wilderness", { [ITEMS.berry]: () => this.feed(hungryPuffle) }, "message2");
        });
        // All interactive events end here

        const { doorOpen, caveMelted } = this.state;
        this.goto(distantDoor, doorOpen ? 2 : 1);
        if(caveMelted) {
            this.goto(distantDoor, 3);
        }

        this.goto(hungryPuffle, 1);
        hungryPuffle.visible = !this.state.havePuffle;
    }

    feed(hungryPuffle) {
        this.game.heldItem = ITEMS.nothing;
        this.scrollTo(-520);
        this.game.lockControls(true);
        this.play(hungryPuffle, 2, () => {
            hungryPuffle.visible = false;
            this.game.lockControls(false);
        });
    }
}
