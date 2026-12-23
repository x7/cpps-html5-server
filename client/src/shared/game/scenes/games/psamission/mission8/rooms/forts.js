import { setTowerClock } from "../../missionClock.js";
import { isShopSunk, Mission8Room } from "../mission8Room.js";

export class FortsRoom extends Mission8Room {
    create() {
        this.width = 1648;

        // fortsBackground
        this.add.image(-2, 5, "fortsBackground");

        // giftShop
        const giftShop = this.add.sprite(129, 227, "giftShop/0001");

        // searchLight1
        this.addLoop(-120, 47, "searchLight1", 69);

        // searchLight2
        this.addLoop(47, 84, "searchLight2", 69);

        // fortsFront
        this.add.image(0, 34, "fortsFront");

        // snowFort
        this.add.image(915, 371, "snowFort");

        // flagPole
        this.add.image(1323, 54, "flagPole");

        // orangeFlag
        this.addLoop(1179, 90, "orangeFlag", 16);

        // clockTower
        const clockTower = this.add.sprite(1807, 14, "clockTower/0001");

        // clockFlagPole
        this.add.image(1943, 132, "clockFlagPole");

        // clockFlag
        this.addLoop(1935, 156, "clockFlag", 16);

        // clockFort
        this.add.image(1841, 351, "clockFort");

        const targetButton = this.addHitArea(2539, 201, "targetButtonHit");
        const plazaButton = this.addHitArea(2782, 233, "plazaButtonHit");
        const townButton = this.addHitArea(97, 202, "townButtonHit");
        const rinkButton = this.addHitArea(750, 178, "rinkButtonHit");
        const plaqueButton = this.addHitArea(2616, 418, "plaqueButtonHit");

        // mapPiece
        const mapPiece = this.add.sprite(138, 101, "mapPiece/0001/0001");
        const mapPiecePart2 = this.add.sprite(138, 101, "mapPiecePart2/0001/0001");

        // mapPiecePart3
        const mapPiecePart3 = this.add.sprite(138, 101, "mapPiecePart3/0001/0001");

        // mapPiecePart4
        const mapPiecePart4 = this.add.sprite(138, 101, "mapPiecePart4/0001/0001");

        // mapBlowingAway
        const mapBlowingAway = this.add.sprite(1154, -68, "mapBlowingAway/0001");
        const mapButton = this.addZone(1295, 120, 60, 60);

        // clockTime
        const clockTime = this.addText(2178, 219, "", { font: "cplcd", size: 87, color: "#dbedf0", align: "center", width: 186 });

        // clockPeriod
        const clockPeriod = this.addText(2355, 221, "", { font: "cplcd", size: 55, color: "#dbedf0" });

        // clockDay
        const clockDay = this.addText(2200, 341, "", { font: "CCComicrazyBold", size: 20, align: "center", width: 216 });

        // Creating animations starts here
        this.createSequence("clockTower", 2, 36, { rewind: true });
        this.createFilm("mapPiece", 1, 126);
        this.createSequence("mapBlowingAway", 2, 150);
        this.createAnimation("mapPiece/0002", 6);
        // Creating animations ends here

        mapPiece.labels = { blowingIn: 1, stuck: 2, gone: 3 };
        this.mapPiece = mapPiece;
        this.followFrames(mapPiece, mapPiecePart2, mapPiecePart3, mapPiecePart4);
        this.showOnFrames(mapPiece, mapButton, 2);
        this.onPoseEnd(mapPiece, "blowingIn", 126, () => {
            this.game.lockControls(false);
            this.goto(mapPiece, "stuck");
        });

        // All interactive events start here
        mapButton.on("pointerup", () => {
            this.state.fortsMap = "plaza";
            this.game.lockControls(true);
            this.scrollTo(-300);
            this.goto(mapPiece, "gone");
            mapBlowingAway.visible = true;
            this.play(mapBlowingAway, 2, () => {
                mapBlowingAway.visible = false;
                this.game.lockControls(false);
            });

            this.scene.time.delayedCall(333, () => this.panScreen(570, 57));
        });

        targetButton.on("pointerup", () => this.play(clockTower, 2));
        this.exitButton(plazaButton, "up", () => this.game.goToRoom("plaza", -90));
        this.exitButton(townButton, "up", () => this.game.goToRoom("town", -1050));
        this.exitButton(rinkButton, "up", () => this.showMessage("forts", "message2"));
        plaqueButton.on("pointerup", () => this.showMessage("forts", "message1"));
        // All interactive events end here

        this.clock = { time: clockTime, period: clockPeriod, day: clockDay };
        this.goto(giftShop, isShopSunk(this.state) ? 2 : 1);
        this.goto(mapPiece, this.state.fortsMap === "stuck" ? "stuck" : "gone");
        mapBlowingAway.visible = false;
        setTowerClock(this.clock, true);
    }

    enter() {
        super.enter();
        if(this.state.fortsMap !== "waiting") {
            return;
        }

        this.state.fortsMap = "stuck";
        this.scrollTo(-70);
        this.game.lockControls(true);
        this.goto(this.mapPiece, "blowingIn");
    }

    tick() {
        setTowerClock(this.clock, true);
    }
}
