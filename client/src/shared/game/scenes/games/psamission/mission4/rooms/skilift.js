import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class SkiLiftRoom extends MissionRoom {
    create() {
        this.still = true;

        // skiliftBackground
        this.add.image(-12, -81, "skiliftBackground");

        // wheelLine
        const wheelLine = this.add.image(745, 373, "wheelLine");

        // wheelLineTurning
        const wheelLineTurning = this.addLoop(743, 347, "wheelLineTurning", 50);

        // wheelNotch
        const wheelNotch = this.addLoop(733, 383, "wheelNotch", 50);

        // wheelRim
        this.add.image(759, 304, "wheelRim");

        // rimMark
        const rimMark = this.addLoop(761, 325, "rimMark", 50);

        // motor
        this.add.image(378, 473, "motor");

        // motorLine
        this.addLoop(475, 122, "motorLine", 22);

        // motorNotch
        this.addLoop(466, 141, "motorNotch", 22);

        // beltEnd
        const beltEnd = this.addLoop(384, 76, "beltEnd", 71);

        // belt
        const belt = this.addLoop(436, 94, "belt", 71);

        // beltBuckle
        const beltBuckle = this.addLoop(414, 72, "beltBuckle", 71);

        // post
        this.add.image(770, -59, "post");

        // postLine
        const postLine = this.add.image(782, 270, "postLine");

        // postLineTurning
        const postLineTurning = this.addLoop(781, 244, "postLineTurning", 50);

        // postNotch
        const postNotch = this.addLoop(771, 279, "postNotch", 50);

        // postTop
        this.add.image(926, -58, "postTop");

        const leftExit = this.addHitArea(0, 64, "leftExitHit", false);
        const rightExit = this.addHitArea(1358, 64, "rightExitHit", false);
        const liftButton = this.addHitArea(174, 110, "liftButtonHit");

        this.scenes = {
            broken: [wheelLine, postLine],
            fixed: [wheelLineTurning, wheelNotch, rimMark, beltEnd, belt, beltBuckle, postLineTurning, postNotch]
        };

        // All interactive events start here
        liftButton.on("pointerup", () => this.useLift());
        this.closeUpExits([leftExit, rightExit], () => this.game.goToRoom("skivillage", -640));
        // All interactive events end here

        this.showScene(this.state.liftFixed ? "fixed" : "broken");
    }

    enter() {
        super.enter();
        this.playSound("skiLift", 999);
    }

    useLift() {
        this.heldAction("skiLift", {
            [ITEMS.nothing]: this.state.liftFixed ? "message2" : "message1",
            [ITEMS.scissors]: "message3",
            [ITEMS.comb]: "message4",
            [ITEMS.wrench]: "message5",
            [ITEMS.lifeShooter]: "message6",
            [ITEMS.fishingRod]: "message7",
            [ITEMS.rope]: "message8",
            [ITEMS.shooterWithRod]: "message9",
            [ITEMS.shooterWithRope]: "message9",
            [ITEMS.telescope]: "message10",
            [ITEMS.belt]: () => this.fixLift(),
            [ITEMS.fur]: "message12"
        });
    }

    fixLift() {
        this.game.heldItem = ITEMS.nothing;
        this.showScene("fixed");
        this.game.lastFrames.sad = "default2";
        this.showMessage("skiLift", "message11");
        this.state.liftFixed = true;
    }
}
