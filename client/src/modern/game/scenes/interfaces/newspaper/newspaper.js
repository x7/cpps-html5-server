import { NewspaperBaseScene } from "../../../../../shared/game/scenes/interfaces/newspaper/newspaperScene.js";
import { SCENE_INTERFACE_NEWSPAPER, SCENE_NEWS_FORM } from "../../sceneNames";
import { displayError } from "../../error/errorHelper";
import { getSceneManager } from "../../../../main";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import newspaperData from "../../../gamedata/interfaces/newspaper.json";

const SHELL = {
    key: "newspaper",
    path: "assets/interfaces/newspaper/newspaper.json",
    current: newspaperData,
    openForm: (kind, onClose) => {
        getSceneManager().launch(SCENE_NEWS_FORM, { kind, onClose, session: ClientPenguin.getClient().getSession(), displayError });
    },
    onOpen: () => ClientPenguin.getClient()?.startReading(),
    onClose: () => ClientPenguin.getClient()?.stopReading()
};

export class InterfaceNewspaperScene extends NewspaperBaseScene {
    constructor() {
        super(SCENE_INTERFACE_NEWSPAPER, SHELL);
    }
}
