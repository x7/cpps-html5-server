import { NewsArchiveBaseScene } from "../../../../../shared/game/scenes/interfaces/newsarchive/newsArchive.js";
import { SCENE_INTERFACE_NEWS_ARCHIVE, SCENE_INTERFACE_NEWSPAPER } from "../../sceneNames";

export class NewsArchiveScene extends NewsArchiveBaseScene {
    constructor() {
        super(SCENE_INTERFACE_NEWS_ARCHIVE, { version: "modern", paperScene: SCENE_INTERFACE_NEWSPAPER });
    }
}
