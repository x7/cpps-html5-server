import { ITEMS } from "../items.js";
import { Mission11Room } from "../mission11Room.js";

export class BeaconRoom extends Mission11Room {
    create() {
        this.width = 1880;
        this.anchors = { rory: [{ frame: 1, x: 664, y: 399 }] };

        // beaconBackground
        this.add.image(-1, 0, "beaconBackground");

        // rory
        const rory = this.add.sprite(311, 313, "rory/0001/0001");
        const roryPart2 = this.add.sprite(311, 313, "roryPart2/0001/0001");

        // roryPart3
        const roryPart3 = this.add.sprite(311, 313, "roryPart3/0001/0001");

        // roryPart4
        const roryPart4 = this.add.sprite(311, 313, "roryPart4/0001/0001");

        // lens
        const lens = this.add.sprite(1022, 716, "lens/0001");

        const stairsButton = this.addHitArea(36, 545, "stairsButtonHit");
        const launchPadButton = this.addHitArea(2872, 473, "launchPadButtonHit");
        const lightButton = this.addHitArea(1453, 29, "lightButtonHit");
        const roryButton = this.addZone(584, 335, 195, 352);

        // Creating animations starts here
        this.createAnimation("rory/0001", 75);
        this.createPoses("rory", 76, [2, 4, 6, 8, 9]);
        this.createLoopWithIntro("rory/0010", 8, 76);
        this.createPoses("rory", 61, [3, 7], 6);
        this.createFilm("rory", 5, 84);
        // Creating animations ends here

        rory.labels = {
            start1: 1, talking1: 2, listening1: 3, talking2: 4, backToWork: 5, getLens: 6, listening2: 7, talking3: 8,
            point: 9, fix: 10
        };
        this.followFrames(rory, roryPart2, roryPart3, roryPart4);
        this.characters = { rory: rory };
        this.showOnFrames(rory, roryButton, 1, 10);
        this.onPoseEnd(rory, "backToWork", 30, () => this.goto(rory, "start1"));

        // Setting all interactives sprites starts here
        this.makeClickable(lens);
        // Setting all interactives sprites ends here

        // All interactive events start here
        roryButton.on("pointerup", () => this.talkToRory());
        lens.on("pointerup", () => this.takeLens(lens));
        this.exitButton(stairsButton, "up", () => this.game.goToRoom("lighthouse", -1360));
        this.exitButton(launchPadButton, "up", () => this.showMessage("beacon", "message2"));
        lightButton.on("pointerup", () => this.showMessage("beacon", "message1"));
        // All interactive events end here

        const { roryLens, haveLens } = this.state;
        this.goto(rory, roryLens ? "fix" : "start1");
        lens.visible = !haveLens;
    }

    talkToRory() {
        const { state, game } = this;
        const line = this.pickLine();
        if(line == null) {
            this.showMessage("misc", "message8");
            return;
        }

        if(line === 8) {
            state.roryLens = true;
            game.heldItem = ITEMS.nothing;
        }

        this.scrollTo(0);
        this.startDialog("rory", line);
    }

    pickLine() {
        const { state } = this;
        if(this.emptyHanded) {
            return this.nextLine();
        }

        if(state.roryLens) {
            return null;
        }

        if(this.holding(ITEMS.canWithWater)) {
            state.roryWater = true;
            return 6;
        }

        if(this.holding(ITEMS.can)) {
            state.roryCan = true;
            return 4;
        }

        return this.holding(ITEMS.iceLens) ? 8 : null;
    }

    nextLine() {
        const { state } = this;
        const { roryIntro, roryLens, roryWater, roryCan, haveCan, rory } = state;
        if(!roryIntro) {
            state.roryIntro = true;
            return 1;
        }

        if(roryLens) {
            return 9;
        }

        if(roryWater) {
            return 7;
        }

        if(roryCan) {
            return 5;
        }

        if(haveCan) {
            state.roryCan = true;
            return 4;
        }

        return rory ? 3 : 1;
    }

    enter() {
        super.enter();
        this.playSound("waves", 999);
    }

    takeLens(lens) {
        if(!this.state.roryLens) {
            this.showMessage("beacon", "message3");
            return;
        }

        this.takeItem(ITEMS.lens, "haveLens", lens);
    }
}
