import { ITEMS } from "../items.js";
import { Mission11Room } from "../mission11Room.js";

export class MazeCliffRoom extends Mission11Room {
    create() {
        this.width = 2500;
        this.loops = true;

        // mazecliffBackground
        this.add.image(-2, 0, "mazecliffBackground");
        this.add.image(3998, 0, "mazecliffBackgroundPart2");

        // torch1
        this.addLoop(968, -34, "torch1", 11);

        // torchStand1
        this.add.image(966, 138, "torchStand1");

        // torch2
        this.addLoop(460, -34, "torch2", 11);

        // torchStand2
        this.add.image(459, 138, "torchStand2");

        // cliffFront
        this.add.image(-187, 100, "cliffFront");
        this.add.image(3813, 100, "cliffFrontPart2");

        // ladder
        const ladder = this.add.sprite(590, -279, "ladder/0001");

        const ladderButton = this.addHitArea(474, 30, "ladderButtonHit");
        const nextPath = this.addHitArea(3174, 340, "nextPathHit");
        const climbButton = this.addZone(598, 92, 289, 729);

        // Creating animations starts here
        this.createAnimation("ladder/0002", 96, 0);
        // Creating animations ends here

        ladder.labels = { up: 1, falling: 2, down: 3 };
        this.ladder = ladder;
        this.showOnFrames(ladder, ladderButton, 1);
        this.showOnFrames(ladder, climbButton, 3);
        this.soundOnPose(ladder, "falling", "ladderKnock", 38, 42, 43);
        this.onPoseEnd(ladder, "falling", 96, () => {
            this.game.lockControls(false);
            this.goto(ladder, "down");
        });

        // All interactive events start here
        ladderButton.on("pointerup", () => this.useItem(ITEMS.corn, () => this.dropLadder(), () => this.showMessage("maze", "message1")));
        this.exitButton(climbButton, "up", () => this.game.goToRoom("herbdesk", -580));
        this.exitButton(nextPath, "up", () => this.game.goToRoom("mazeriver", -900));
        // All interactive events end here

        this.goto(ladder, this.state.ladderDown ? "down" : "up");
    }

    enter() {
        super.enter();
        this.playSound("fire", 999);
    }

    dropLadder() {
        this.state.ladderDown = true;
        this.playSound("pop", 1, 80);
        this.scrollTo(0);
        this.game.lockControls(true);
        this.goto(this.ladder, "falling");
    }
}
