import { ITEMS } from "../items.js";
import { MazePathRoom } from "../mission11Room.js";

export class MazePopcornRoom extends MazePathRoom {
    create() {
        this.width = 2821;
        this.loops = true;

        // mazepopcornBackground
        this.add.image(0, -92, "mazepopcornBackground");
        this.add.image(4000, -92, "mazepopcornBackgroundPart2");

        // farHills
        this.add.image(-4, 26, "farHills").setScale(2);

        // cornField
        this.add.image(-162, 8, "cornField");
        this.add.image(3838, 8, "cornFieldPart2");

        // pawPrints
        this.add.image(3115, 491, "pawPrints");

        const backPath = this.addHitArea(681, 209, "backPathHit");
        const leftPath = this.addHitArea(2912, 166, "leftPathHit");
        const rightPath = this.addHitArea(3660, 160, "rightPathHit");

        // popcornPiles
        this.add.image(155, 494, "popcornPiles");
        this.add.image(4155, 494, "popcornPilesPart2");

        // paper1
        const paper1 = this.add.sprite(3799, 561, "paper1/0001");

        const cornButton1 = this.addHitArea(2421, 589, "cornButton1Hit");
        const cornButton3 = this.addHitArea(5233, 593, "cornButton3Hit");
        const cornButton2 = this.addHitArea(4566, 477, "cornButton2Hit");
        const cornButton4 = this.addHitArea(1241, 559, "cornButton4Hit");
        const waterCanButton = this.addHitArea(2805, 515, "waterCanButtonHit");
        const pileButton2 = this.addHitArea(2989, 837, "pileButton2Hit");
        const pileButton1 = this.addHitArea(349, 843, "pileButton1Hit");

        // Setting all interactives sprites starts here
        this.makeClickable(paper1);
        // Setting all interactives sprites ends here

        // All interactive events start here
        for(const cornButton of [cornButton1, cornButton2, cornButton3, cornButton4, pileButton1, pileButton2]) {
            this.lookAt(cornButton, "maze", "message7");
        }

        this.lookAt(waterCanButton, "maze", "message8");
        paper1.on("pointerup", () => this.takeItem(ITEMS.paper1, "havePaper1", paper1));
        this.exitButton(backPath, "up", () => this.leavePopcorn());
        this.exitButton(leftPath, "up", () => this.startPath(3));
        this.exitButton(rightPath, "up", () => this.startPath(2));
        // All interactive events end here

        paper1.visible = !this.state.havePaper1;
    }

    leavePopcorn() {
        this.state.currentPath = 1;
        this.goBack();
    }
}
