import { WaddleScene } from "../../../../../shared/game/scenes/waddle/waddleScene.js";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { getWaddleTitle, leaveWaddle } from "../../world/waddles/waddleHelper";
import { SCENE_INTERFACE_WADDLE } from "../../sceneNames";

export class InterfaceWaddleScene extends WaddleScene {
    constructor() {
        super(SCENE_INTERFACE_WADDLE, { fonts: ["cpBurbankSmall"], titleFont: "cpBurbankSmall", nameFont: "cpBurbankSmall" });
    }

    getTitle() {
        return getWaddleTitle(this.waddle);
    }

    getUsername() {
        return ClientPenguin.getClient().getUsername();
    }

    leaveWaddle() {
        leaveWaddle(this.room);
    }
}
