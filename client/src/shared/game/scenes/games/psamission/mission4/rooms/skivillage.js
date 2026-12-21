import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class SkiVillageRoom extends MissionRoom {
    create() {
        this.width = 3375;
        this.loops = true;
        this.anchors = {
            sad: [
                { frame: 1, x: 2236, y: 528 },
                { frame: 4, x: 2232, y: 524 },
                { frame: 6, x: 2224, y: 500 }
            ]
        };

        // skivillageBackground
        this.add.image(-41, 0, "skivillageBackground");
        this.add.image(3959, 0, "skivillageBackgroundPart2");

        const lodgeDoor = this.addButton("lodgeDoor", [3014, 251], [3015, 245], [3003, 237]);

        // village
        this.add.image(0, -4, "village");
        this.add.image(4000, -4, "villagePart2");

        const sportShopDoor = this.addButton("sportShopDoor", [3542, 313], [3553, 314], [3544, 314]);

        // skiHill
        this.add.image(-1485, 70, "skiHill");
        this.add.image(2515, 70, "skiHillPart2");

        // skiHillPart3
        this.add.image(6515, 70, "skiHillPart3");

        // tubes
        const tubes = this.add.sprite(3588, 363, "tubes/0001");

        const tubesButton = this.addHitArea(3639, 470, "tubesButtonHit");

        // closedSign
        this.add.image(1437, 340, "closedSign");

        // chair1
        const chair1 = this.addLoop(1393, 37, "chair1", 340);

        // chair2
        const chair2 = this.addLoop(2246, 180, "chair2", 340);

        // beltBack
        const beltBack = this.addLoop(2045, 281, "beltBack", 340);

        // runningLift
        const runningLift = this.add.image(1407, 36, "runningLift");

        // belt
        const belt = this.addLoop(2052, 285, "belt", 340);

        // chair3
        const chair3 = this.addLoop(1389, 40, "chair3", 340);

        // chair4
        const chair4 = this.addLoop(1859, 188, "chair4", 340);

        // wheel
        const wheel = this.add.image(1761, 110, "wheel");

        // riderChair1
        const riderChair1 = this.addLoop(1393, 38, "riderChair1", 340);

        // riderChair2
        const riderChair2 = this.addLoop(1422, 38, "riderChair2", 340);

        // riderBeltBack
        const riderBeltBack = this.addLoop(2044, 281, "riderBeltBack", 340);

        // riderLift
        const riderLift = this.add.image(1407, 36, "riderLift");

        // riderBelt
        const riderBelt = this.addLoop(2052, 285, "riderBelt", 340);

        // riderChair3
        const riderChair3 = this.addLoop(1389, 41, "riderChair3", 340);

        // riderChair4
        const riderChair4 = this.addLoop(1407, 52, "riderChair4", 340);

        // riderBack
        const riderBack = this.addLoop(1409, 43, "riderBack", 340);

        // riderChair5
        const riderChair5 = this.addLoop(1390, 41, "riderChair5", 340);

        // riderChair6
        const riderChair6 = this.addLoop(1859, 189, "riderChair6", 340);

        // riderWheel
        const riderWheel = this.add.image(1761, 110, "riderWheel");

        // rider
        const rider = this.addLoop(2040, 188, "rider", 340);

        // skiLift
        const skiLift = this.add.image(1407, 36, "skiLift");

        // sad
        const sad = this.add.sprite(2138, 335, "sad/0001");

        const sadButton = this.addHitArea(2181, 495, "sadButtonHit");
        const sadHappyButton = this.addHitArea(2195, 473, "sadHappyButtonHit");

        // fur
        const fur = this.add.sprite(2085, 533, "fur/0001");

        const beachButton = this.addHitArea(241, 222, "beachButtonHit");
        const skiLiftButton = this.addHitArea(2004, 160, "skiLiftButtonHit");
        const sledRunsButton = this.addHitArea(2404, 183, "sledRunsButtonHit");
        const closedSignButton = this.addHitArea(4849, 391, "closedSignButtonHit");
        const mountainButton = this.addHitArea(1421, 111, "mountainButtonHit");

        // Creating animations starts here
        this.createAnimation("sad/0003", 75);
        this.createAnimation("sad/0004", 75);
        this.createAnimation("sad/0007", 75);
        this.createSequence("tubes", 2, 34, { rewind: true });
        this.createAnimation("sad/0005", 52, 0);
        // Creating animations ends here

        this.scenes = {
            broken: [skiLift],
            running: [chair1, chair2, beltBack, runningLift, belt, chair3, chair4, wheel],
            withRider: [riderChair1, riderChair2, riderBeltBack, riderLift, riderBelt, riderChair3, riderChair4, riderBack, riderChair5, riderChair6, riderWheel, rider]
        };
        sad.labels = { start: 1, default1: 2, complaining: 3, hopeful: 4, default2: 5, default3: 6, thanking: 7, default4: 8 };
        this.characters = { sad: sad };
        this.showOnFrames(sad, sadButton, 1, 2);
        this.showOnFrames(sad, sadHappyButton, 6);

        // Setting all interactives sprites starts here
        this.makeClickable(fur);
        // Setting all interactives sprites ends here

        // All interactive events start here
        tubesButton.on("pointerup", () => this.play(tubes, 2));
        sadButton.on("pointerup", () => this.talkTo("sad", 1, -680));

        sadHappyButton.on("pointerup", () => {
            this.talkTo("sad", 2, -680);
            this.state.sadHappy = true;
        });

        fur.on("pointerup", () => {
            this.showMessage("skiVillage", "message4");
            this.takeItem(ITEMS.fur, "haveFur", fur);
        });

        this.exitButton(lodgeDoor, "up", () => this.game.goToRoom("lodge", -310));
        this.exitButton(sportShopDoor, "up", () => this.game.goToRoom("sportshop", -1460));
        this.exitButton(beachButton, "up", () => this.game.goToRoom("beach", -180));
        this.exitButton(skiLiftButton, "up", () => this.game.goToRoom("skilift"));
        this.exitButton(mountainButton, "up", () => this.rideLift());
        this.exitButton(closedSignButton, "up", () => this.showMessage("skiVillage", "message2"));
        sledRunsButton.on("pointerup", () => this.showMessage("skiVillage", "message1"));
        // All interactive events end here

        const { liftFixed, sadHappy, haveFur } = this.state;
        fur.visible = !haveFur;
        this.showScene(this.pickLift(liftFixed, sadHappy));
        sad.visible = !sadHappy;
        this.gotoCharacter("sad", this.game.lastFrames.sad ?? "start");
    }

    pickLift(liftFixed, sadHappy) {
        if(sadHappy) {
            return "withRider";
        }

        return liftFixed ? "running" : "broken";
    }

    rideLift() {
        if(this.state.liftFixed) {
            this.game.goToRoom("mountain", -360);
            return;
        }

        this.showMessage("skiVillage", "message3");
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame !== "default2") {
            return;
        }

        const { sad } = this.characters;
        this.state.sadHappy = true;
        sad.once("animationcomplete", () => {
            this.nextFrame(sad);
            this.game.lastFrames.sad = "default3";
        });
    }
}
