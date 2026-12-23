import { setTowerClock } from "../../missionClock.js";
import { Mission9Room } from "../mission9Room.js";

export class FortsRoom extends Mission9Room {
    create() {
        this.width = 1648;

        // fortsBackground
        this.add.image(-2, 5, "fortsBackground");

        // searchLight1
        this.addLoop(-120, 47, "searchLight1", 69);

        // searchLight2
        this.addLoop(47, 84, "searchLight2", 69);

        // fortsFront
        this.add.image(0, 34, "fortsFront");

        const targetButton = this.addHitArea(2539, 201, "targetButtonHit");

        // clockTower
        const clockTower = this.add.sprite(1807, 14, "clockTower/0001");

        // clockFlagPole
        this.add.image(1943, 132, "clockFlagPole");

        // clockFlag
        this.addLoop(1935, 156, "clockFlag", 16);

        // clockFort
        this.add.image(1841, 351, "clockFort");

        // snowFort
        this.add.image(915, 371, "snowFort");

        // flagPole
        this.add.image(1323, 54, "flagPole");

        // orangeFlag
        this.addLoop(1179, 90, "orangeFlag", 16);

        // plazaPengs
        const plazaPengs = this.add.sprite(3011, 455, "plazaPengs/0001");

        const plazaButton = this.addHitArea(2782, 233, "plazaButtonHit");
        const townButton = this.addHitArea(97, 202, "townButtonHit");
        const rinkButton = this.addHitArea(750, 178, "rinkButtonHit");
        const plaqueButton = this.addHitArea(2616, 418, "plaqueButtonHit");

        // clockTime
        const clockTime = this.addText(2178, 219, "", { font: "cplcd", size: 87, color: "#dbedf0", align: "center", width: 186 });

        // clockPeriod
        const clockPeriod = this.addText(2355, 221, "", { font: "cplcd", size: 55, color: "#dbedf0" });

        // clockDay
        const clockDay = this.addText(2200, 341, "", { font: "CCComicrazyBold", size: 20, align: "center", width: 216 });

        // Creating animations starts here
        this.createSequence("clockTower", 2, 36, { rewind: true });
        // Creating animations ends here

        plazaPengs.labels = { start: 1, stuck: 2, gone: 4 };

        // All interactive events start here
        targetButton.on("pointerup", () => this.play(clockTower, 2));
        this.exitButton(plazaButton, "up", () => this.game.goToRoom("plaza", -90));
        this.exitButton(townButton, "up", () => this.game.goToRoom("town", -1050));
        this.exitButton(rinkButton, "up", () => this.showMessage("forts", "message2"));
        plaqueButton.on("pointerup", () => this.showMessage("forts", "message1"));
        // All interactive events end here

        this.placePlazaPengs(plazaPengs);
        this.clock = { time: clockTime, period: clockPeriod, day: clockDay };
        setTowerClock(this.clock, true);
    }

    tick() {
        setTowerClock(this.clock, true);
    }
}
