import { ITEMS } from "../items.js";
import { MazePathRoom } from "../mission11Room.js";

export class MazeEndRoom extends MazePathRoom {
    create() {
        this.width = 2821;
        this.loops = true;

        // mazeendBackground
        this.add.image(0, -92, "mazeendBackground");
        this.add.image(4000, -92, "mazeendBackgroundPart2");

        // farHills
        this.add.image(-4, 26, "farHills").setScale(2);

        // cornField
        this.add.image(-162, -220, "cornField");
        this.add.image(3838, -220, "cornFieldPart2");

        const backPath = this.addHitArea(717, 209, "backPathHit");

        // plank
        const plank = this.add.sprite(3719, 667, "plank/0001");

        // paper4
        const paper4 = this.add.sprite(4060, 772, "paper4/0001");

        const cornButton1 = this.addHitArea(2249, 593, "cornButton1Hit");
        const cornButton3 = this.addHitArea(5233, 593, "cornButton3Hit");
        const cornButton2 = this.addHitArea(4827, 559, "cornButton2Hit");
        const cornButton4 = this.addHitArea(1552, 465, "cornButton4Hit");

        // Setting all interactives sprites starts here
        this.makeClickable(plank);
        this.makeClickable(paper4);
        // Setting all interactives sprites ends here

        // All interactive events start here
        for(const cornButton of [cornButton1, cornButton2, cornButton3, cornButton4]) {
            this.lookAt(cornButton, "maze", "message7");
        }

        plank.on("pointerup", () => this.takeItem(ITEMS.plank, "havePlank", plank));
        paper4.on("pointerup", () => this.takeItem(ITEMS.paper4, "havePaper4", paper4));
        this.exitButton(backPath, "up", () => this.goBack());
        // All interactive events end here

        plank.visible = !this.state.havePlank;
        paper4.visible = !this.state.havePaper4;
    }
}
