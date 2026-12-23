import { CrabRoom } from "../crabRoom.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class ClearingARoom extends CrabRoom {
    create() {
        this.width = 1998;

        // clearingaBackground
        this.add.image(-131, -22, "clearingaBackground");
        this.add.image(3869, -22, "clearingaBackgroundPart2");

        const pufflesExit = this.addHitArea(2026, 276, "pufflesExitHit", false);
        const cliffExit = this.addHitArea(3473, 258, "cliffExitHit", false);
        const riverExit = this.addHitArea(698, 279, "riverExitHit", false);

        // berryBush
        const berryBush = this.add.sprite(1282, 398, "berryBush/0001");

        // runningCrab
        const runningCrab = this.add.sprite(824, 456, "runningCrab/0001");

        // Creating animations starts here
        this.createAnimation("runningCrab/0001", 102);
        this.createSequence("berryBush", 2, 11, { rewind: true });
        this.createSequence("runningCrab", 2, 57);
        // Creating animations ends here

        this.addWalkSound(runningCrab);
        this.soundOnFrames(berryBush, "treeshake", 2);

        // Setting all interactives sprites starts here
        this.makeClickable(berryBush);
        // Setting all interactives sprites ends here

        // All interactive events start here
        this.exitButton(pufflesExit, "up", () => this.game.goToRoom("puffles", -610));
        this.exitButton(cliffExit, "up", () => this.game.goToRoom("cliff", -400));
        this.exitButton(riverExit, "up", () => this.game.goToRoom("river", -540));
        berryBush.on("pointerover", () => this.play(berryBush, 2));
        berryBush.on("pointerup", () => this.showMessage("wilderness", "message8"));
        // All interactive events end here

        this.watchForCrab(runningCrab, { left: -450, screenX: -280, seenFrame: 55, seenIn: ["crabClearing", "crabCliff"] });
    }
}

export class ClearingBRoom extends MissionRoom {
    create() {
        this.width = 1980;

        // clearingbBackground
        this.add.image(0, 0, "clearingbBackground");
        this.add.image(4000, 0, "clearingbBackgroundPart2");

        const cliffExit = this.addHitArea(495, 317, "cliffExitHit", false);
        const pufflesExit = this.addHitArea(3236, 350, "pufflesExitHit", false);

        // tree
        const tree = this.add.sprite(1436, 96, "tree/0001");

        const treeButton = this.addHitArea(1468, 95, "treeButtonHit");
        const berryBagButton = this.addHitArea(1747, 388, "berryBagButtonHit");

        // Creating animations starts here
        this.createSequence("tree", 2, 45);
        // Creating animations ends here

        tree.labels = { berriesDown: 45, noBerries: 46 };
        this.showOnFrames(tree, treeButton, 1, 44);
        this.showOnFrames(tree, berryBagButton, 45);
        this.soundOnFrames(tree, "pop", 3, 43);

        // All interactive events start here
        this.exitButton(cliffExit, "up", () => this.game.goToRoom("cliff", -470));
        this.exitButton(pufflesExit, "up", () => this.game.goToRoom("puffles", -570));

        treeButton.on("pointerup", () => {
            this.heldAction("wilderness", { [ITEMS.scissors]: () => this.cutBag(tree) }, "message1");
        });

        berryBagButton.on("pointerup", () => {
            this.takeItem(ITEMS.berryBag, "haveBag");
            this.goto(tree, this.state.haveBag ? "noBerries" : "berriesDown");
        });
        // All interactive events end here

        const { haveBag, berriesDown } = this.state;
        if(berriesDown) {
            this.goto(tree, haveBag ? "noBerries" : "berriesDown");
        }
    }

    cutBag(tree) {
        this.game.heldItem = ITEMS.nothing;
        this.game.lockControls(true);
        this.play(tree, 2, () => {
            this.state.berriesDown = true;
            this.game.lockControls(false);
        });
    }
}
