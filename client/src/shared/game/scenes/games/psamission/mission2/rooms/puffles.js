import { clipName } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class PufflesRoom extends MissionRoom {
    create() {
        this.width = 1988;

        // pufflesBackground
        this.add.image(-79, -38, "pufflesBackground");
        this.add.image(3921, -38, "pufflesBackgroundPart2");

        // branch
        const branch = this.add.image(3343, 691, "branch/0001");
        const clearing1Exit = this.addHitArea(1779, 281, "clearing1ExitHit", false);
        const clearing2Exit = this.addHitArea(459, 281, "clearing2ExitHit", false);
        const outsideCaveExit = this.addHitArea(3147, 281, "outsideCaveExitHit", false);
        const scareButton = this.addHitArea(1439, 491, "scareButtonHit");

        // calmPuffles
        const calmPuffles = [
            this.addLoop(1683, 588, "blackPuffle1", 110),
            this.addLoop(1715, 667, "blackPuffle2", 110),
            this.addLoop(1683, 588, "blackPuffle3", 110),
            this.addLoop(1417, 273, "greenPuffle1", 24),
            this.addLoop(1447, 360, "greenPuffle2", 24),
            this.addLoop(1439, 550, "greenPuffle3", 24),
            this.addLoop(1845, 475, "purplePuffle", 51),
            this.addLoop(2297, 558, "pinkPuffle", 34),
            this.addLoop(2090, 534, "bluePuffle1", 34),
            this.addLoop(2089, 557, "bluePuffle2", 34),
            this.addLoop(2271, 590, "bluePuffle3", 34),
            this.addLoop(2148, 590, "bluePuffle4", 34),
            this.addLoop(2149, 590, "bluePuffle5", 34)
        ];

        // scaredPuffles
        const scaredPuffles = [
            this.addLoop(932, 433, "scaredPurplePuffle1", 120),
            this.addLoop(1886, 489, "scaredPurplePuffle2", 120),
            this.addLoop(780, 484, "scaredPurplePuffle3", 120),
            this.addLoop(1122, 530, "scaredGreenPuffle1", 120),
            this.addLoop(1466, 612, "scaredGreenPuffle2", 120),
            this.addLoop(991, 584, "scaredGreenPuffle3", 120),
            this.addLoop(2032, 543, "scaredBluePuffle1", 120),
            this.addLoop(2108, 598, "scaredBluePuffle2", 120),
            this.addLoop(2002, 591, "scaredBluePuffle3", 120),
            this.addLoop(2262, 500, "scaredPinkPuffle1", 120),
            this.addLoop(2342, 561, "scaredPinkPuffle2", 120),
            this.addLoop(2232, 555, "scaredPinkPuffle3", 120)
        ];
        const scaredBlackPuffle = this.add.sprite(1669, 587, "scaredBlackPuffle/0001");

        // waitingPuffle
        const waitingPuffle1 = this.addLoop(1684, 594, "waitingPuffle1", 90);
        const waitingPuffle2 = this.addLoop(1684, 594, "waitingPuffle2", 90);

        // fedPuffle
        const fedPuffle = this.add.sprite(937, -69, "fedPuffle/0001");

        // Creating animations starts here
        this.createAnimation("scaredBlackPuffle", 120, 0);
        this.createAnimation("fedPuffle", 330, 0);
        // Creating animations ends here

        this.scenes = {
            calm: [scareButton, ...calmPuffles],
            scared: [...scaredPuffles, scaredBlackPuffle],
            waiting: [waitingPuffle1, waitingPuffle2],
            fed: [fedPuffle],
            empty: []
        };

        this.onFrame(scaredBlackPuffle, 120, () => this.showScene("waiting"));
        this.onFrame(fedPuffle, 330, () => {
            this.game.shell.missionLayer.showPuffle(true);
            this.game.lockControls(false);
            this.showScene("empty");
        });

        // Setting all interactives sprites starts here
        this.makeClickable(branch);
        this.makeClickable(waitingPuffle1);
        this.makeClickable(waitingPuffle2);
        // Setting all interactives sprites ends here

        // All interactive events start here
        branch.on("pointerup", () => this.showMessage("puffles", "message1"));

        this.exitButton(clearing1Exit, "up", () => this.game.goToRoom("clearing1", -620));
        this.exitButton(clearing2Exit, "up", () => this.game.goToRoom("clearing2", -610));
        this.exitButton(outsideCaveExit, "up", () => this.game.goToRoom("outsidecave", -620));

        scareButton.on("pointerup", () => {
            this.scrollTo(-600);
            this.state.scaredPuffles = true;
            this.showScene("scared");
        });

        waitingPuffle1.on("pointerup", () => this.feedPuffle());
        waitingPuffle2.on("pointerup", () => this.feedPuffle());
        // All interactive events end here

        this.showScene(this.startScene());
    }

    startScene() {
        if(this.state.gotPuffle) {
            return "empty";
        }

        return this.state.scaredPuffles ? "waiting" : "calm";
    }

    sceneEntered(scene, shown) {
        for(const object of shown) {
            if(object.anims != null) {
                object.play(`puffles/${clipName(object)}`);
            }
        }

        if(scene === "scared") {
            this.game.lockControls(true);
        }

        if(scene === "waiting") {
            this.game.lockControls(false);
        }
    }

    feedPuffle() {
        const game = this.game;
        if(this.emptyHanded) {
            this.showMessage("puffles", "message2");
            return;
        }

        if(this.holding(ITEMS.berry)) {
            game.heldItem = ITEMS.nothing;
            this.state.gotPuffle = true;
            this.scrollTo(-600);
            this.showScene("fed");
            game.lockControls(true);

            return;
        }

        this.showMessage("puffles", this.holding(ITEMS.comb) ? "message3" : "message4");
    }
}
