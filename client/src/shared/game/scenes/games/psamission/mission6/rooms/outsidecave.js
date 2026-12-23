import { CrabRoom } from "../crabRoom.js";
import { ITEMS } from "../items.js";

export class OutsideCaveRoom extends CrabRoom {
    create() {
        this.width = 2001;

        // outsidecaveBackground
        this.add.image(0, 0, "outsidecaveBackground");
        this.add.image(4000, 0, "outsidecaveBackgroundPart2");

        // caveDoor
        const caveDoor = this.add.image(1506, -9, "caveDoor/0002");

        // petDoor
        const petDoor = this.add.sprite(1666, 174, "petDoor/0001");
        const petDoorPart2 = this.add.sprite(1666, 174, "petDoorPart2/0001");

        // petDoorPart3
        const petDoorPart3 = this.add.sprite(1666, 174, "petDoorPart3/0001");

        // petDoorPart4
        const petDoorPart4 = this.add.sprite(1666, 174, "petDoorPart4/0001");

        const doorButton = this.addHitArea(1911, 417, "doorButtonHit");
        const petDoorButton = this.addHitArea(2007, 596, "petDoorButtonHit");
        const caveExit = this.addHitArea(1917, 359, "caveExitHit", false);

        // runningCrab
        const runningCrab = this.add.sprite(1816, 579, "runningCrab/0001");

        const riverExit = this.addHitArea(447, 365, "riverExitHit", false);
        const pufflesExit = this.addHitArea(3281, 365, "pufflesExitHit", false);

        // Creating animations starts here
        this.createAnimation("runningCrab/0001", 102);
        this.createSequence("runningCrab", 2, 93);
        this.createSequence("petDoor", 2, 230);
        // Creating animations ends here

        this.petDoor = petDoor;
        this.puffle = this.game.shell.missionLayer;
        this.followFrames(petDoor, petDoorPart2, petDoorPart3, petDoorPart4);
        this.addWalkSound(runningCrab);
        this.soundOnFrames(runningCrab, "berryThrow", 62);
        this.soundOnFrames(runningCrab, "berryBounce", 68, 75, 84);
        this.soundOnFrames(petDoor, "berryThrow", 12, 54);
        this.soundOnFrames(petDoor, "berryBounce", 17, 26, 35, 59, 68, 77);
        this.soundOnFrames(petDoor, "puffleSqueeze", 98);
        this.soundOnFrames(petDoor, "doorOpens", 126);
        this.onFrame(petDoor, 51, () => this.missBerry());

        // All interactive events start here
        this.exitButton(riverExit, "up", () => this.game.goToRoom("river", -700));
        this.exitButton(pufflesExit, "up", () => this.game.goToRoom("puffles", -570));

        this.exitButton(caveExit, "up", () => {
            this.game.heldItem = ITEMS.nothing;
            this.game.goToRoom("cave", this.state.caveMelted ? -250 : -1570);
        });

        doorButton.on("pointerup", () => this.showMessage("wilderness", "message5"));
        petDoorButton.on("pointerup", () => {
            this.heldAction("wilderness", { [ITEMS.berry]: () => this.throwBerry() }, "message6");
        });
        // All interactive events end here

        const { doorOpen, caveMelted } = this.state;
        this.showObjects([petDoor, petDoorPart2, petDoorPart3, petDoorPart4], !caveMelted);
        this.showObjects([doorButton, petDoorButton], !doorOpen);
        caveExit.visible = doorOpen;
        caveDoor.visible = caveMelted;
        this.goto(petDoor, doorOpen ? 230 : 1);
        this.openDoor = () => {
            this.showObjects([doorButton, petDoorButton], false);
            caveExit.visible = true;
        };

        this.watchForCrab(runningCrab, {
            left: -1000, right: -350, screenX: -630, seenFrame: 91, seenIn: ["crabCave", "crabRiver", "crabClearing", "crabCliff"]
        });
    }

    throwBerry() {
        this.game.heldItem = ITEMS.nothing;
        this.puffle.showPuffle(false);
        if(this.state.havePuffle) {
            this.game.lockControls(true);
            this.scrollTo(-670);
        }

        this.play(this.petDoor, 2, () => {
            this.state.doorOpen = true;
            this.openDoor();
            this.game.lockControls(false);
        });
    }

    missBerry() {
        if(!this.state.havePuffle) {
            this.showMessage("wilderness", "message11");
            this.goto(this.petDoor, 1);
        }
    }
}
