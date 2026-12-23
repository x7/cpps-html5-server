import { MissionRoom } from "../../missionRoom.js";

export class FootageRoom extends MissionRoom {
    create() {
        this.still = true;

        // blankScreen
        const blankScreen = this.add.sprite(14, 31, "blankScreen/0001");
        const blankScreenPart2 = this.add.sprite(140, 26, "blankScreenPart2/0001");

        // film
        const film = this.add.sprite(-1137, -1, "film/0012/0001");
        const filmPart2 = this.add.sprite(-1137, -1, "filmPart2/0012/0001");

        // filmPart3
        const filmPart3 = this.add.sprite(-1137, -1, "filmPart3/0012/0001");

        // filmPart4
        const filmPart4 = this.add.sprite(-1137, -1, "filmPart4/0012/0001");

        // monitors
        this.add.image(-1137, -1, "monitors");

        const leftExit = this.addHitArea(-9, 20, "leftExitHit", false);
        const rightExit = this.addHitArea(1305, 20, "rightExitHit", false);

        // Creating animations starts here
        this.createSequence("blankScreen", 1, 11);
        this.createSequence("blankScreenPart2", 1, 11);
        this.createAnimation("film/0012", 299, 0);
        // Creating animations ends here

        this.blankParts = [blankScreen, blankScreenPart2];
        this.filmParts = [film, filmPart2, filmPart3, filmPart4];
        this.followFrames(...this.filmParts);

        // All interactive events start here
        this.closeUpExits([leftExit, rightExit], () => {
            this.state.videoViewed = true;
            this.game.goToRoom("hq", -1910);
        });
        // All interactive events end here

        this.playFootage();
    }

    enter() {
        super.enter();
        this.game.invOn = false;
    }

    playFootage() {
        const [blankScreen, blankScreenPart2] = this.blankParts;
        const [film] = this.filmParts;
        this.showObjects(this.blankParts, true);
        this.showObjects(this.filmParts, false);
        this.play(blankScreenPart2, 1);
        this.play(blankScreen, 1, () => {
            this.showObjects(this.blankParts, false);
            this.showObjects(this.filmParts, true);
            this.goto(film, 12);
            film.once("animationcomplete", () => this.playFootage());
        });
    }
}
