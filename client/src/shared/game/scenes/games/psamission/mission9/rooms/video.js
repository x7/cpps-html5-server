import { Mission9Room } from "../mission9Room.js";

const KLUTZY_TICKS = 37;

export class VideoRoom extends Mission9Room {
    create() {
        this.width = 760;
        this.still = true;
        this.anchors = { herb: [{ frame: 1, x: 508, y: 356 }, { frame: 20, x: 644, y: 307 }] };

        // videoBackground
        this.add.image(-272, -50, "videoBackground");

        // herbNeck
        const herbNeck = this.add.sprite(-286, -452, "herbNeck/0001");

        // herb
        const herb = this.add.sprite(-286, -452, "herb/0001/0001");
        const herbPart2 = this.add.sprite(-286, -452, "herbPart2/0001/0001");

        // herbPart3
        const herbPart3 = this.add.sprite(-286, -452, "herbPart3/0001/0001");

        // herbPart4
        const herbPart4 = this.add.sprite(-286, -452, "herbPart4/0001/0001");

        // staticScreen
        const staticScreen = this.add.sprite(-1142, -30, "staticScreen/0001");

        // Creating animations starts here
        this.createSequence("staticScreen", 1, 12);
        this.createAnimation("herb/0001", 75);
        this.createPoses("herb", 76, [11, 16]);
        this.createPoses("herb", 76, [3, 5, 9], 12);
        this.createLoopWithIntro("herb/0007", 16, 76);
        this.createLoopWithIntro("herb/0013", 52, 76);
        this.createLoopWithIntro("herb/0015", 66, 76);
        this.createLoopWithIntro("herb/0017", 39, 83);
        this.createLoopWithIntro("herb/0019", 8, 404);
        this.createFilm("herb", 2, 37);
        this.createFilm("herb", 4, 37);
        this.createFilm("herb", 6, 37);
        this.createFilm("herb", 8, 37);
        this.createFilm("herb", 10, 37);
        this.createFilm("herb", 12, 37);
        this.createFilm("herb", 14, 37);
        this.createFilm("herb", 18, 31);
        this.createFilm("herb", 20, 136);
        this.createFilm("herb", 21, 15);
        this.createFilm("herb", 22, 107);
        // Creating animations ends here

        herb.labels = {
            dancing: 1, klutzy1: 2, northPole: 3, klutzy2: 4, planning: 5, klutzy3: 6, attention: 7, klutzy4: 8, denying: 9,
            klutzy5: 10, doubting: 11, klutzy6: 12, puffles: 13, klutzy7: 14, rodents: 15, alliteration: 16, shouting: 17,
            balloon: 18, scolding: 19, findingCamera: 20, end: 21, static: 22
        };
        this.followFrames(herb, herbNeck, herbPart2, herbPart3, herbPart4);
        this.characters = { herb: herb };
        this.busyPoses = ["balloon", "findingCamera", "end"];
        for(let idx = 1; idx <= 7; idx++) {
            this.busyPoses.push(`klutzy${idx}`);
            this.soundOnPose(herb, `klutzy${idx}`, "crabStep", 5, 14);
            this.onPoseEnd(herb, `klutzy${idx}`, KLUTZY_TICKS, () => this.startDialog("herb", idx + 1));
        }

        this.onPoseEnd(herb, "shouting", 39, () => this.game.talk.advance());
        this.onPoseEnd(herb, "balloon", 31, () => this.startDialog("herb", 9));
        this.onPoseEnd(herb, "findingCamera", 119, () => this.startDialog("herb", 10));
        this.onPoseEnd(herb, "end", 15, () => this.goto(herb, "static"));
        this.onPoseEnd(herb, "static", 32, () => {
            this.game.goToRoom("hq", -1810);
            this.game.talkOnArrival(100, "gEnd", 3);
        });

        this.goto(herb, "dancing");
        this.play(staticScreen, 1, () => {
            staticScreen.visible = false;
            this.startDialog("herb", 1);
        });
    }

    enter() {
        super.enter();
        this.game.lockControls(true);
    }
}
