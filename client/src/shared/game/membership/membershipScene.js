import { ASSET_TYPES } from "../assets/assetTypes.js";
import { BaseScene } from "../scenes/baseScene.js";
import { addButtonStates } from "../scenes/buttonHelper.js";
import { SCENE_MEMBERSHIP } from "./membership.js";

const BUTTONS = ["close", "buy"];

export class MembershipScene extends BaseScene {
    constructor() {
        super(SCENE_MEMBERSHIP);
    }

    init(data) {
        super.init(data);
        this.popup = data.popup;
        this.atlas = `membership_${data.popup}`;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: this.atlas,
            paths: [`/shared/assets/membership/${this.popup}/${this.popup}.json`]
        });
    }

    createContent() {
        const blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        blocker.setOrigin(0, 0);
        blocker.setInteractive();

        for(const frame of this.textures.get(this.atlas).getFrameNames()) {
            this.addPart(frame);
        }

        this.sceneManager.sendToTop(SCENE_MEMBERSHIP);
    }

    addPart(frame) {
        const part = frame.split("/")[1];
        if(part.endsWith("Over") || part.endsWith("Down")) {
            return;
        }

        const image = this.add.image(0, 0, this.atlas, frame);
        image.setOrigin(0, 0);
        if(!BUTTONS.includes(part)) {
            return;
        }

        image.setInteractive({ pixelPerfect: true, useHandCursor: true });
        addButtonStates(image, frame);
        image.on("pointerup", () => this.sceneManager.stop(SCENE_MEMBERSHIP));
    }
}
