import symbols from "../../../gamedata/games/dancecontest/symbols.json";
import { runActions } from "../timeline/player/timelinePlayer.js";
import { findHover } from "../timeline/timelineGameHelper.js";
import { TimelineGameScene } from "../timeline/timelineGameScene.js";
import { receiveFloor } from "./danceFloor.js";
import { handleKeyDown, handleKeyUp } from "./danceMoves.js";
import { wrapText } from "../timeline/flashText.js";
import { BUTTON_SCRIPTS, FRAME_SCRIPTS, MOUSE_CLIPS } from "./danceScripts.js";
import { ARROW_KEYS } from "../keys.js";

export class DanceContestScene extends TimelineGameScene {
    constructor(key) {
        super(key);
        this.setTimeline({
            assetKey: "dancecontest_",
            assetPath: "/shared/assets/games/dancecontest",
            fileName: "dance",
            fonts: ["cpBurbankSmall", "cpBurbankSmallBold", "cpBurbankBgWdBold", "cpBurbankSmallItal", "cpCCComicrazy"],
            keys: ARROW_KEYS,
            frameScripts: FRAME_SCRIPTS,
            buttonScripts: BUTTON_SCRIPTS,
            names: symbols,
            mouseClips: MOUSE_CLIPS,
            wrapText: wrapText
        });
    }

    startGame() {
        this.gameState.engine = null;
    }

    pressKey(event) {
        this.handleKey(handleKeyDown, event);
    }

    releaseKey(event) {
        this.handleKey(handleKeyUp, event);
    }

    handleKey(handler, event) {
        if(this.gameState.engine != null) {
            handler(this.gameState.engine, event.keyCode);
            runActions(this);
        }
    }

    receiveFloor(packet) {
        if(this.gameState?.engine != null) {
            receiveFloor(this.gameState.engine, packet);
            runActions(this);
        }
    }

    tick() {
        super.tick();
        if(this.gameState.pointerSeen) {
            findHover(this);
        }
    }
}
