import { getPenguinTime } from "../../missionClock.js";
import { MissionRoom } from "../../missionRoom.js";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export class FortsRoom extends MissionRoom {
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

        // clockTower
        const clockTower = this.add.sprite(1807, 14, "clockTower/0001");

        // clockFlagPole
        this.add.image(1943, 132, "clockFlagPole");

        // clockFlag
        this.addLoop(1935, 156, "clockFlag", 16);

        const targetButton = this.addHitArea(2539, 201, "targetButtonHit");

        // snowFort
        this.add.image(915, 371, "snowFort");

        // flagPole
        this.add.image(1323, 54, "flagPole");

        // orangeFlag
        this.addLoop(1179, 90, "orangeFlag", 16);

        const plazaButton = this.addHitArea(2782, 233, "plazaButtonHit");
        const townButton = this.addHitArea(97, 202, "townButtonHit");
        const rinkButton = this.addHitArea(750, 178, "rinkButtonHit");
        const plaqueButton = this.addHitArea(2616, 418, "plaqueButtonHit");

        // tracks
        const tracks = this.add.image(209, 387, "tracks");
        // clockTime
        const clockTime = this.addText(2178, 219, "", { font: "cplcd", size: 87, color: "#dbedf0", align: "center", width: 186 });

        // clockPeriod
        const clockPeriod = this.addText(2355, 221, "", { font: "cplcd", size: 55, color: "#dbedf0" });

        // clockDay
        const clockDay = this.addText(2200, 341, "", { font: "CCComicrazyBold", size: 20, align: "center", width: 216 });

        // Creating animations starts here
        this.createSequence("clockTower", 2, 36, { rewind: true });
        // Creating animations ends here

        this.tracks = [tracks];
        this.showOnFrames(clockTower, targetButton, 1);
        this.clock = { time: clockTime, period: clockPeriod, day: clockDay };

        // All interactive events start here
        targetButton.on("pointerup", () => this.play(clockTower, 2));
        this.exitButton(plazaButton, "up", () => this.game.goToRoom("plaza", -90));
        this.exitButton(townButton, "up", () => this.game.goToRoom("town", -1050));
        this.exitButton(rinkButton, "up", () => this.showMessage("forts", "message2"));
        plaqueButton.on("pointerup", () => this.showMessage("forts", "message1"));
        // All interactive events end here

        this.setClock();
    }

    tick() {
        this.setClock();
    }

    setClock() {
        const now = getPenguinTime();
        const hours = now.getHours();
        const minutes = String(now.getMinutes()).padStart(2, "0");
        this.clock.time.setText(`${hours % 12 || 12}:${minutes}`);
        this.clock.period.setText(hours > 11 ? "PM" : "AM");
        this.clock.day.setText(DAYS[now.getDay()]);
    }
}
