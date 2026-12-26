import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { hideRoom, showRoom } from "../../games/gameHelper";
import { SCENE_INTERFACE_VIDEO_PLAYER } from "../../sceneNames";
import { createFilm } from "./videoPlayerHelper";

export class InterfaceVideoPlayerScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_VIDEO_PLAYER);
    }

    init(data) {
        super.init(data);
        this.video = data.video;
        this.onClose = data.onClose;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.VIDEO,
            name: this.video,
            paths: [`assets/interfaces/videoplayer/${this.video}.mp4`]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "ninjaprogress",
            paths: ["assets/interfaces/ninjaprogress/ninjaprogress.json"]
        });
    }

    createContent() {
        hideRoom(this);
        this.events.once("shutdown", () => showRoom(this));

        const videoplayerBackground = this.add.rectangle(0, 0, this.scale.width, this.scale.height, 0x000000);
        videoplayerBackground.setOrigin(0, 0);

        createFilm(this, this.video);

        // videoplayerCloseButton
        const videoplayerCloseButton = this.add.image(1442, 14, "ninjaprogress", "ninjaprogress/close");
        videoplayerCloseButton.setOrigin(0, 0);
        videoplayerCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        videoplayerCloseButton.on("pointerup", () => {
            this.close();
        });

        this.sceneManager.sendToTop(SCENE_INTERFACE_VIDEO_PLAYER);
    }

    close() {
        this.sceneManager.stop(SCENE_INTERFACE_VIDEO_PLAYER);
        this.onClose?.();
    }
}
