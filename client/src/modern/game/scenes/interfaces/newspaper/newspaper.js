import { NewspaperBaseScene } from "../../../../../shared/game/scenes/interfaces/newspaper/newspaperScene.js";
import { SCENE_INTERFACE_NEWSPAPER } from "../../sceneNames";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import newspaperData from "../../../gamedata/interfaces/newspaper.json";

const SHELL = {
    key: "newspaper",
    path: "assets/interfaces/newspaper/newspaper.json",
    current: newspaperData,
    onOpen: () => ClientPenguin.getClient()?.startReading(),
    onClose: () => ClientPenguin.getClient()?.stopReading()
};

export class InterfaceNewspaperScene extends NewspaperBaseScene {
    constructor() {
        super(SCENE_INTERFACE_NEWSPAPER, SHELL);
    }
}
