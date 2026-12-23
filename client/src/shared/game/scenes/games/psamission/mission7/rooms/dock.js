import { ITEMS } from "../items.js";
import { Mission7Room } from "../mission7Room.js";

const FIRST_LINES = { waiting: 5, true: 2 };

export class DockRoom extends Mission7Room {
    create() {
        this.width = 3140;
        this.loops = true;
        this.anchors = {
            snow: [
                { frame: 4, x: 3006, y: 468 },
                { frame: 5, x: 3630, y: 464 },
                { frame: 7, x: 3006, y: 468 },
                { frame: 8, x: 3630, y: 464 },
                { frame: 9, x: 3006, y: 468 },
                { frame: 10, x: 3630, y: 464 },
                { frame: 11, x: 3006, y: 468 },
                { frame: 12, x: 3630, y: 464 },
                { frame: 19, x: 3006, y: 468 },
                { frame: 20, x: 3630, y: 464 },
                { frame: 22, x: 3006, y: 468 },
                { frame: 23, x: 3630, y: 464 },
                { frame: 24, x: 3006, y: 468 },
                { frame: 25, x: 3630, y: 464 },
                { frame: 26, x: 3006, y: 468 },
                { frame: 27, x: 3630, y: 464 }
            ]
        };

        // dockBackground
        this.add.image(-2, 20, "dockBackground");
        this.add.image(3998, 20, "dockBackgroundPart2");

        // boat
        this.addLoop(640, 348, "boat", 80);

        // dockFront
        this.add.image(0, 80, "dockFront");
        this.add.image(4000, 80, "dockFrontPart2");

        // searchLight1
        this.addLoop(4504, 87, "searchLight1", 69);

        // searchLight2
        this.addLoop(4672, 124, "searchLight2", 69);

        // town
        this.add.image(1939, 199, "town");

        const snowButton = this.addHitArea(-8, 346, "snowButtonHit");
        snowButton.setScale(2);

        // tubes
        const tubes = this.add.sprite(153, 287, "tubes/0001");

        const tubesButton = this.addHitArea(195, 410, "tubesButtonHit");
        const skiVillageButton = this.addHitArea(2403, 292, "skiVillageButtonHit");
        const beachButton = this.addHitArea(1585, 292, "beachButtonHit");
        const townButton = this.addHitArea(4309, 254, "townButtonHit");
        const boatButton = this.addHitArea(625, 332, "boatButtonHit");

        // blueTeam
        const blueTeam = this.add.sprite(2787, 319, "blueTeam/0001/0001");
        const blueTeamPart2 = this.add.sprite(2787, 319, "blueTeamPart2/0001/0001");

        // blueTeamPart3
        const blueTeamPart3 = this.add.sprite(2787, 319, "blueTeamPart3/0001/0001");

        // blueTeamPart4
        const blueTeamPart4 = this.add.sprite(2787, 319, "blueTeamPart4/0001/0001");
        const boyButton = this.addZone(2878, 386, 271, 403);
        const girlButton = this.addZone(3608, 340, 133, 277);
        const needRingButton = this.addZone(3608, 392, 133, 225);
        const practiceButton = this.addZone(3608, 392, 133, 225);

        // Creating animations starts here
        this.createSequence("tubes", 2, 33, { rewind: true });
        this.createPoses("blueTeam", 47, [2, 3]);
        this.createPoses("blueTeam", 75, [1, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 19, 20, 21, 22, 23, 24, 25, 26, 27]);
        // Creating animations ends here

        blueTeam.labels = {
            start: 1, default1: 2, startingGame: 3, boyTalking: 4, girlTalking: 5, girlTelling: 6, boyAgreeing: 7,
            girlExplaining: 8, boyCheering: 9, girlAsking: 10, boyDoubting: 11, girlDoubting: 12, default2: 13,
            girlSighing: 17, boyWondering: 19, girlStumped: 20, noTarget: 21, boyHappy: 22, girlThanking: 23,
            boyPromising: 24, practising: 25, boyShouting: 26, girlShouting: 27, gone: 28, givingTarget: 21
        };
        this.characters = { snow: blueTeam };
        this.followFrames(blueTeam, blueTeamPart2, blueTeamPart3, blueTeamPart4);
        this.showOnFrames(blueTeam, boyButton, 1);
        this.showOnFrames(blueTeam, girlButton, 1);
        this.showOnFrames(blueTeam, needRingButton, 21);
        this.showOnFrames(blueTeam, practiceButton, 25);
        this.soundOnFrames(tubes, "tubes", 15, 17, 25, 28);

        // All interactive events start here
        this.addSnow(snowButton);
        for(const button of [boyButton, girlButton]) {
            button.on("pointerup", () => this.talkTo("snow", FIRST_LINES[this.state.targetChat] ?? 1, -1285));
        }

        needRingButton.on("pointerup", () => {
            const haveRing = this.holding(ITEMS.lifePreserver);
            if(haveRing) {
                this.game.heldItem = ITEMS.nothing;
            }

            this.scrollTo(-1285);
            this.startDialog("snow", haveRing ? 9 : 8);
        });

        practiceButton.on("pointerup", () => {
            this.scrollTo(-1285);
            this.startDialog("snow", 10);
        });

        tubesButton.on("pointerup", () => this.play(tubes, 2));
        this.exitButton(skiVillageButton, "up", () => this.game.goToRoom("skivillage", -1410));
        this.exitButton(beachButton, "up", () => this.game.goToRoom("beach"));
        this.exitButton(townButton, "up", () => this.game.goToRoom("town", -80));
        this.exitButton(boatButton, "up", () => this.showMessage("dock", "message1"));
        // All interactive events end here

        this.goto(blueTeam, this.pickPose());
    }

    enter() {
        super.enter();
        this.playSound("waves", 999);
        const { gameLine } = this.state;
        if(gameLine != null) {
            this.state.gameLine = null;
            this.startDialogAfter(500, "snow", gameLine);
        }
    }

    pickPose() {
        const { videoViewed, gavePerserver, haveTarget } = this.state;
        if(!videoViewed) {
            return "gone";
        }

        if(gavePerserver) {
            return "practising";
        }

        return haveTarget ? "noTarget" : "start";
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "startingGame") {
            this.game.goToRoom("minigame");
        }

        if(frame === "boyHappy") {
            this.state.gavePerserver = true;
        }

        if(frame === "givingTarget") {
            this.game.heldItem = ITEMS.target;
            this.state.haveTarget = true;
        }
    }
}
