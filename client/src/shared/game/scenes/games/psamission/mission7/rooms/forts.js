import { setTowerClock } from "../../missionClock.js";
import { ITEMS } from "../items.js";
import { Mission7Room } from "../mission7Room.js";

export class FortsRoom extends Mission7Room {
    create() {
        this.width = 1648;
        this.anchors = { rory: [{ frame: 1, x: 2110, y: 401 }], endG: [{ frame: 1, x: 1862, y: 475 }] };

        // fortsBackground
        this.add.image(-2, 5, "fortsBackground");

        // searchLight1
        this.addLoop(-120, 47, "searchLight1", 69);

        // searchLight2
        this.addLoop(47, 84, "searchLight2", 69);

        // fortsFront
        this.add.image(0, 34, "fortsFront");

        // brokenClock
        const brokenClock = this.add.sprite(1841, 14, "brokenClock/0001/0001");
        const brokenClockPart2 = this.add.sprite(1841, 14, "brokenClockPart2/0001/0001");

        // brokenClockPart3
        const brokenClockPart3 = this.add.sprite(1841, 14, "brokenClockPart3/0001/0001");

        // brokenClockPart4
        const brokenClockPart4 = this.add.sprite(1841, 14, "brokenClockPart4/0001/0001");

        // clockTarget
        const clockTarget = this.add.sprite(2507, 203, "clockTarget/0001");

        // clockTower
        const clockTower = this.add.sprite(1807, 14, "clockTower/0001");

        // clockFlagPole
        const clockFlagPole = this.add.image(1943, 132, "clockFlagPole");

        // clockFlag
        const clockFlag = this.addLoop(1935, 156, "clockFlag", 16);

        // clockFort
        const clockFort = this.add.image(1841, 351, "clockFort");

        const targetButton = this.addHitArea(2539, 201, "targetButtonHit");

        // snowFort
        this.add.image(915, 371, "snowFort");

        // flagPole
        this.add.image(1323, 54, "flagPole");

        // orangeFlag
        this.addLoop(1179, 90, "orangeFlag", 16);

        const snowButton = this.addHitArea(-12, 500, "snowButtonHit");
        const plazaButton = this.addHitArea(2776, 229, "plazaButtonHit");
        const townButton = this.addHitArea(97, 202, "townButtonHit");
        const rinkButton = this.addHitArea(750, 178, "rinkButtonHit");
        const plaqueButton = this.addHitArea(2616, 418, "plaqueButtonHit");
        const clockButton = this.addHitArea(2260, 379, "clockButtonHit");

        // rory
        const rory = this.add.sprite(1925, 338, "rory/0001/0001");

        // g
        const g = this.add.sprite(1347, 329, "g/0001");
        const roryButton = this.addZone(2016, 353, 169, 305);

        // clockTime
        const clockTime = this.addText(2178, 219, "", { font: "cplcd", size: 87, color: "#dbedf0", align: "center", width: 186 });

        // clockPeriod
        const clockPeriod = this.addText(2355, 221, "", { font: "cplcd", size: 55, color: "#dbedf0" });

        // clockDay
        const clockDay = this.addText(2200, 341, "", { font: "CCComicrazyBold", size: 20, align: "center", width: 216 });

        // Creating animations starts here
        this.createAnimation("brokenClock/0001", 700);
        this.createSequence("clockTower", 2, 36, { rewind: true });
        this.createAnimation("rory/0001", 64);
        this.createAnimation("rory/0002", 39);
        this.createPoses("rory", 75, [3, 4, 5, 6, 7, 8]);
        this.createAnimation("rory/0009", 39);
        this.createAnimation("g/0002", 54, 0);
        this.createAnimation("g/0003", 75);
        // Creating animations ends here

        rory.labels = {
            start: 1, default1: 2, greeting: 3, talking: 4, explaining: 5, pointing: 6, shrugging: 7, laughing: 8, phoneRinging: 9
        };
        g.labels = { start: 1, walkingIn: 2, talking: 3, default1: 4, leaving: 5 };
        this.characters = { rory: rory, endG: g };
        this.followFrames(brokenClock, brokenClockPart2, brokenClockPart3, brokenClockPart4);
        this.showOnFrames(rory, roryButton, 1, 2);
        this.onLoopFrame(rory, 9, 9, () => this.callHerbert());
        this.onLoopFrame(g, 2, 54, () => this.startDialog("endG", 1));

        // All interactive events start here
        this.addSnow(snowButton, ITEMS.goodSnow);
        roryButton.on("pointerup", () => {
            this.scrollTo(-610);
            this.startDialog("rory", this.pickLine());
        });

        targetButton.on("pointerup", () => this.play(clockTower, 2));
        this.exitButton(plazaButton, "up", () => this.game.goToRoom("plaza", -90));
        this.exitButton(townButton, "up", () => this.game.goToRoom("town", -1050));
        this.exitButton(rinkButton, "up", () => this.showMessage("forts", "message2"));
        plaqueButton.on("pointerup", () => this.showMessage("forts", "message1"));
        this.exitButton(clockButton, "up", () => this.game.goToRoom("clock"));
        // All interactive events end here

        const { clockFixed, targetAdded } = this.state;
        this.clock = { time: clockTime, period: clockPeriod, day: clockDay };
        this.goto(rory, "start");
        this.goto(brokenClock, 1);
        this.goto(clockTarget, 2);
        this.showObjects([brokenClock, brokenClockPart2, brokenClockPart3, brokenClockPart4], !clockFixed);
        this.showObjects([clockTower, clockFlagPole, clockFlag, clockFort, targetButton, clockTime, clockPeriod, clockDay], clockFixed);
        clockTarget.visible = targetAdded && !clockFixed;
        setTowerClock(this.clock, true);
    }

    enter() {
        super.enter();
        if(this.state.clockFixed) {
            this.scrollTo(-610);
            this.startDialog("rory", 4);
        }
    }

    tick() {
        setTowerClock(this.clock, true);
    }

    pickLine() {
        const { clockChat, roryIntro } = this.state;
        if(clockChat) {
            return 3;
        }

        return roryIntro ? 2 : 1;
    }

    callHerbert() {
        if(this.called) {
            return;
        }

        this.called = true;
        this.game.ringPhone("herbertPhone", 1);
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "callEndG") {
            this.game.lockControls(true);
            this.goto(this.characters.endG, "walkingIn");
        }

        if(frame === "leaving") {
            this.game.goToRoom("conclusion");
        }
    }
}
