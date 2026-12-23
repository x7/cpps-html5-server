import { ITEMS } from "../items.js";
import { MazePathRoom } from "../mission11Room.js";

const LAST_ITEMS = 5;
const NO_PAPER = 7;
const NO_POPCORN = 3;
const MISC_MESSAGES = [
    ["message5", "message17"],
    ["message11", "message10"],
    ["message13", "message12"],
    ["message16", "message15"]
];

export class MazeRoom extends MazePathRoom {
    create() {
        this.width = 2821;
        this.loops = true;

        // mazeBackground
        this.add.image(0, -92, "mazeBackground");
        this.add.image(4000, -92, "mazeBackgroundPart2");

        // farHills
        this.add.image(-4, 26, "farHills").setScale(2);

        // cornField
        this.add.image(-162, 8, "cornField");
        this.add.image(3838, 8, "cornFieldPart2");

        // pawPrints
        const pawPrints = this.add.sprite(3077, 490, "pawPrints/0001");

        // popcornTrail
        const popcornTrail = this.add.sprite(754, 538, "popcornTrail/0001");

        const backPath = this.addHitArea(681, 209, "backPathHit");
        const leftPath = this.addHitArea(2975, 165, "leftPathHit");
        const rightPath = this.addHitArea(3744, 160, "rightPathHit");

        // miscItems
        const miscItems = this.add.sprite(2871, 258, "miscItems/0001");

        const cornButton1 = this.addHitArea(2421, 589, "cornButton1Hit");
        const cornButton3 = this.addHitArea(5233, 593, "cornButton3Hit");
        const cornButton2 = this.addHitArea(4566, 477, "cornButton2Hit");
        const cornButton4 = this.addHitArea(1241, 559, "cornButton4Hit");

        // paper
        const paper = this.add.sprite(3071, 581, "paper/0001");

        const miscButtons = [
            [this.addZone(3113, 562, 137, 96), this.addZone(4083, 331, 173, 294)],
            [this.addZone(2886, 414, 167, 210), this.addZone(4032, 402, 161, 235)],
            [this.addZone(2928, 575, 156, 86), this.addZone(4111, 250, 121, 294)],
            [this.addZone(2895, 495, 109, 118), this.addZone(3987, 564, 286, 133)]
        ];

        // Setting all interactives sprites starts here
        this.makeClickable(paper);
        // Setting all interactives sprites ends here

        // All interactive events start here
        paper.on("pointerup", () => this.takePaper());
        for(const cornButton of [cornButton1, cornButton2, cornButton3, cornButton4]) {
            this.lookAt(cornButton, "maze", "message7");
        }

        miscButtons.forEach((buttons, idx) => {
            buttons.forEach((button, side) => {
                this.showOnFrames(miscItems, button, idx + 1);
                this.lookAt(button, "maze", MISC_MESSAGES[idx][side]);
            });
        });

        this.exitButton(backPath, "up", () => this.goBack());
        this.exitButton(leftPath, "up", () => this.turn("left"));
        this.exitButton(rightPath, "up", () => this.turn("right"));
        // All interactive events end here

        this.paper = paper;
        this.goto(popcornTrail, NO_POPCORN);
        this.goto(miscItems, LAST_ITEMS);
        this.goto(paper, NO_PAPER);
        this.goto(pawPrints, NO_PAPER);
        if(this.wrongTurn < 0) {
            this.showTrail(popcornTrail, miscItems, pawPrints);
        }
    }

    showTrail(popcornTrail, miscItems, pawPrints) {
        const { currentPath, havePaper2, havePaper3 } = this.state;
        const step = this.choices.length;
        const side = this.path[step] === "left" ? 1 : 2;
        if(currentPath === 1) {
            this.goto(popcornTrail, side);
            return;
        }

        if(currentPath === 3) {
            this.goto(miscItems, step + 1);
            return;
        }

        const frame = step * 2 + side;
        this.goto(pawPrints, frame);
        if(![havePaper2, havePaper3][step]) {
            this.goto(this.paper, frame);
        }
    }

    takePaper() {
        const isFirst = this.choices.length === 0;
        if(this.game.swapItem(ITEMS.nothing, isFirst ? ITEMS.paper2 : ITEMS.paper3)) {
            this.state[isFirst ? "havePaper2" : "havePaper3"] = true;
            this.goto(this.paper, NO_PAPER);
        }
    }
}
