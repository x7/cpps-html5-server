import { WaddleScene } from "../../../../../shared/game/scenes/waddle/waddleScene.js";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { leaveWaddle } from "../../world/waddles/waddleHelper";
import { SCENE_INTERFACE_WADDLE } from "../../sceneNames";

export class InterfaceWaddleScene extends WaddleScene {
    constructor() {
        super(SCENE_INTERFACE_WADDLE, { fonts: ["cpBurbankSmall"], titleFont: "cpBurbankSmall", nameFont: "cpBurbankSmall" });
    }

    getUsername() {
        return ClientPenguin.getClient().getUsername();
    }

    leaveWaddle() {
        leaveWaddle(this.room);
    }
}
