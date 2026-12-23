import { ITEMS } from "../items.js";
import { MazePathRoom } from "../mission11Room.js";

export class MazeRiverRoom extends MazePathRoom {
    create() {
        this.width = 2500;
        this.loops = true;

        // mazeriverBackground
        this.add.image(12, -38, "mazeriverBackground");
        this.add.image(3566, -38, "mazeriverBackgroundPart2");

        // ripple1
        this.addLoop(444, 648, "ripple1", 30);

        // ripple2
        this.addLoop(2102, 510, "ripple2", 30);

        // ripple3
        this.addLoop(2042, 496, "ripple3", 30);

        // ripple4
        this.addLoop(1572, 798, "ripple4", 30);

        // ripple5
        this.addLoop(1368, 536, "ripple5", 30);

        // ripple6
        this.addLoop(771, 671, "ripple6", 30);

        // ripple7
        this.addLoop(1801, 513, "ripple7", 30);

        // ripple8
        this.addLoop(2259, 508, "ripple8", 30);

        // ripple9
        this.addLoop(2421, 500, "ripple9", 30);

        // ripple10
        this.addLoop(2357, 517, "ripple10", 30);

        // ripple11
        this.addLoop(1861, 506, "ripple11", 30);

        // ripple12
        this.addLoop(908, 652, "ripple12", 30);

        // ripple13
        this.addLoop(1124, 604, "ripple13", 30);

        // ripple14
        this.addLoop(632, 680, "ripple14", 30);

        // ripple15
        this.addLoop(199, 564, "ripple15", 30);

        // riverBank
        this.add.image(12, 79, "riverBank");
        this.add.image(3495, 79, "riverBankPart2");

        const backPath = this.addHitArea(2878, 261, "backPathHit");
        const nextPath = this.addHitArea(648, 251, "nextPathHit");
        const streamButton = this.addHitArea(362, 607, "streamButtonHit");

        // plank
        const plank = this.add.sprite(683, 596, "plank/0001");

        const cornButton1 = this.addHitArea(1835, 638, "cornButton1Hit");
        const cornButton2 = this.addHitArea(3861, 590, "cornButton2Hit");

        // Creating animations starts here
        // Creating animations ends here

        // Setting all interactives sprites starts here
        this.makeClickable(plank);
        // Setting all interactives sprites ends here

        // All interactive events start here
        this.lookAt(cornButton1, "maze", "message7");
        this.lookAt(cornButton2, "maze", "message7");
        plank.on("pointerup", () => this.takePlank(plank));
        streamButton.on("pointerup", () => this.crossStream(plank));
        this.exitButton(backPath, "up", () => this.goBack());
        this.exitButton(nextPath, "up", () => this.goToCliff());
        // All interactive events end here

        plank.visible = this.state.plankOnRiver;
    }

    takePlank(plank) {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        if(this.game.swapItem(ITEMS.nothing, ITEMS.plank)) {
            this.state.plankOnRiver = false;
            plank.visible = false;
        }
    }

    crossStream(plank) {
        this.useItem(ITEMS.plank, () => {
            this.state.plankOnRiver = true;
            plank.visible = true;
        }, () => this.showMessage("maze", "message3"));
    }

    goToCliff() {
        if(!this.state.plankOnRiver) {
            this.showMessage("maze", "message2");
            return;
        }

        this.game.goToRoom("mazecliff", -70);
    }
}
