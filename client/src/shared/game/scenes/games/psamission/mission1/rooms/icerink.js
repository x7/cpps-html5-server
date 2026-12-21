import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class IceRinkRoom extends MissionRoom {
    create() {
        this.width = 1022;
        this.height = 357;

        // icerinkBackground
        this.add.image(0, 16, "icerinkBackground");

        // skater
        const skater = this.add.sprite(1202, 249, "skater/0001");
        const skaterButton = this.addHitArea(1278, 604, "skaterButtonHit");

        // penguinText
        const penguinText = this.addText(1310, 282, "", { font: "CCComicrazyBold", size: 32, color: "#003366", align: "center", width: 338, wrap: true });

        const doorBtn = this.addHitArea(967, 418, "doorBtnHit");

        // picturesMc
        const picturesMc = this.add.sprite(1747, 702, "picturesMc/0001");

        // Creating animations starts here
        this.createSequence("skater", 2, 397, { rewind: true });
        // Creating animations ends here

        this.showOnFrames(skater, skaterButton, 1);
        this.showOnFrames(skater, penguinText, 258, 338);
        this.soundOnFrames(skater, "IRsnd31", 2);
        this.soundOnFrames(skater, "IRsnd32", 28);
        this.soundOnFrames(skater, "splash", 150);
        this.soundOnFrames(skater, "IRsnd31", 185);
        this.soundOnFrames(skater, "IRsnd33", 215);
        this.soundOnFrames(skater, "IRsnd38", 233);
        this.onFrame(skater, 258, () => penguinText.setText("PEEK-A-BOO!"));
        this.soundOnFrames(skater, "splash", 344);

        // Setting all interactives sprites starts here
        this.makeClickable(picturesMc);
        // Setting all interactives sprites ends here

        // All interactive events start here
        skaterButton.on("pointerup", () => this.play(skater, 2));
        doorBtn.on("pointerup", () => this.game.shell.map.open());

        picturesMc.on("pointerup", () => {
            this.showMessage("icerink", "message1");
            this.takeItem(ITEMS.pictures, "spyGotPictures", picturesMc);
            this.playSound("getobject");
        });
        // All interactive events end here

        picturesMc.visible = !this.state.spyGotPictures;
    }
}
