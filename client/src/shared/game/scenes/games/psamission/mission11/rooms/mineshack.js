import { Mission11Room } from "../mission11Room.js";

export class MineShackRoom extends Mission11Room {
    create() {
        this.width = 3000;
        this.loops = true;
        this.state.mazeChoices = { 1: [], 2: [], 3: [] };

        // mineshackBackground
        this.add.image(-181, -252, "mineshackBackground");
        this.add.image(3819, -252, "mineshackBackgroundPart2");

        const mazePath = this.addHitArea(3331, 245, "mazePathHit");

        // All interactive events start here
        this.exitButton(mazePath, "up", () => this.enterMaze());
        // All interactive events end here
    }

    enterMaze() {
        this.state.currentPath = 1;
        this.game.goToRoom("maze", -1380);
    }
}
