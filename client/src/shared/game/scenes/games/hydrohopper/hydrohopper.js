import movieNames from "../../../gamedata/games/hydrohopper/movieNames.json";
import { TimelineGameScene } from "../timeline/timelineGameScene.js";
import { isPlaying, jump, pressSpace, updatePlayer } from "./hydroGame.js";
import { wrapText } from "./hydroHelper.js";
import { BUTTON_SCRIPTS, FRAME_SCRIPTS } from "./hydroScripts.js";
import { SPACE } from "../keys.js";

export class HydroHopperScene extends TimelineGameScene {
    constructor(key) {
        super(key);
        this.setTimeline({
            assetKey: "hydrohopper_",
            assetPath: "/shared/assets/games/hydrohopper",
            fileName: "hydro",
            fontPath: "assets/fonts",
            fonts: ["cpBurbankSmall", "cpBurbankSmallBold", "cpBurbankBgWdBold"],
            keys: [SPACE],
            frameScripts: FRAME_SCRIPTS,
            buttonScripts: BUTTON_SCRIPTS,
            names: movieNames,
            textGlow: false,
            wrapText: wrapText
        });
    }

    moveMouse(pointer) {
        super.moveMouse(pointer);
        if(isPlaying(this)) {
            updatePlayer(this);
        }
    }

    pressMouse(pointer) {
        super.pressMouse(pointer);
        if(isPlaying(this)) {
            jump(this);
        }
    }

    pressKey(event) {
        if(event.keyCode === SPACE) {
            pressSpace(this);
        }
    }
}
