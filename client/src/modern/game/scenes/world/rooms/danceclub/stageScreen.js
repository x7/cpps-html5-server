import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { createPaperDoll } from "../../../interfaces/playercard/playerCardDoll.js";
import { PAPER_DOLL } from "../../../interfaces/playercard/playerCardData.js";

const DEPTH = 900001;
const SCREEN = { x: 587.5, y: 56 };
const FRONT = { x: 555.2, y: 33.7 };
const DOLL = { x: 701.5, y: 104.9, scale: 0.2805 };
const NAME = { x: 701.5, y: 196 };

// shows whose track is playing

export class StageScreen {
    constructor(scene) {
        this.scene = scene;
        this.screen = this.addImage(SCREEN, "stagescreen/screenOff");
        this.dollHolder = scene.add.container(DOLL.x, DOLL.y);
        this.dollHolder.setScale(DOLL.scale);
        this.dollHolder.setDepth(DEPTH);
        this.addImage(FRONT, "stagescreen/front");

        this.nameText = scene.add.text(NAME.x, NAME.y, "", { fontFamily: "cpBurbankSmallBold", fontSize: "20px", color: "#80fff2" });
        this.nameText.setOrigin(0.5, 0);
        this.nameText.setDepth(DEPTH);
    }

    static preload(scene) {
        scene.assetManager.load({
            scene: scene,
            type: ASSET_TYPES.MULTIATLAS,
            name: "stagescreen",
            paths: ["assets/world/rooms/danceclub/stagescreen.json"]
        });

        scene.assetManager.load({
            scene: scene,
            type: ASSET_TYPES.MULTIATLAS,
            name: "playercard",
            paths: ["assets/interfaces/playercard/playercard.json"]
        });
    }

    addImage({ x, y }, frame) {
        const image = this.scene.add.image(x, y, "stagescreen", frame);
        image.setOrigin(0, 0);
        image.setDepth(DEPTH);

        return image;
    }

    show(track) {
        this.dollHolder.removeAll(true);
        this.nameText.setText(track?.displayName ?? "");
        this.screen.setFrame(track == null ? "stagescreen/screenOff" : "stagescreen/screenOn");
        if(track == null) {
            return;
        }

        const doll = createPaperDoll(this.scene, track.username, track.look);
        doll.setPosition(-PAPER_DOLL.origin.x, -PAPER_DOLL.origin.y);
        this.dollHolder.add(doll);
    }
}
