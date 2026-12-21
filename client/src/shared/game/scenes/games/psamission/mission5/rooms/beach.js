import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class BeachRoom extends MissionRoom {
    create() {
        this.width = 2800;
        this.loops = true;

        // beachBackground
        this.add.image(-58, -38, "beachBackground");
        this.add.image(3942, -38, "beachBackgroundPart2");

        const skiVillageButton = this.addHitArea(1292, 277, "skiVillageButtonHit");
        const dockButton = this.addHitArea(2402, 223, "dockButtonHit");

        const lighthouseDoor = this.addButton("lighthouseDoor", [784, 253], [784, 253], [788, 249]);

        const suppliesButton = this.addHitArea(184, 315, "suppliesButtonHit");
        const ropeButton = this.addHitArea(183, 592, "ropeButtonHit");
        const ropeButton2 = this.addHitArea(573, 592, "ropeButton2Hit");
        const suppliesButton2 = this.addHitArea(370, 297, "suppliesButton2Hit");
        const netButton = this.addHitArea(322, 491, "netButtonHit");

        // tracks
        const tracks = this.add.image(759, 364, "tracks");
        const tracksPart2 = this.add.image(2759, 364, "tracksPart2");
        this.tracks = [tracks, tracksPart2];

        // All interactive events start here
        netButton.on("pointerup", () => {
            if(this.state.haveNet) {
                this.showMessage("lighthouse", "message6");
                return;
            }

            this.takeItem(ITEMS.net, "haveNet");
        });

        this.exitButton(skiVillageButton, "up", () => this.game.goToRoom("skivillage", -160));
        this.exitButton(dockButton, "up", () => this.game.goToRoom("dock", -750));
        this.exitButton(lighthouseDoor, "up", () => this.game.goToRoom("lighthouse", -580));
        suppliesButton.on("pointerup", () => this.showMessage("beach", "message1"));
        suppliesButton2.on("pointerup", () => this.showMessage("beach", "message1"));
        ropeButton.on("pointerup", () => this.showMessage("beach", "message2"));
        ropeButton2.on("pointerup", () => this.showMessage("beach", "message2"));
        // All interactive events end here
    }

    enter() {
        super.enter();
        this.playSound("waves", 999);
    }
}
