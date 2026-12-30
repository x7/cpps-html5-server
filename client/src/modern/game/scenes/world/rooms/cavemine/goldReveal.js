import { RoomMovie, createMovieLayer } from "../../../../../../shared/game/scenes/world/rooms/roomMovie.js";
import { setMovementLocked } from "../../../../puffles/puffleTrickHelper";
import { SCENE_CLOSEUP_GOLD_ADOPTION, SCENE_INTERFACE_GOLD_QUEST } from "../../../sceneNames";

const JACKHAMMER_DEPTH = 185380;

// the jackhammer that digs up the gold puffle

export class GoldReveal extends RoomMovie {
    constructor(scene) {
        super(scene);
        this.penguin = null;
        this.open();
        scene.events.once("shutdown", () => this.release());
    }

    createLayers() {
        const { scene, root } = this;
        const jackhammer = root.child("goldRevealObjDepth_mc");
        this.background = root.child("background_mc.goldRevealBg_mc");
        this.jackhammer = jackhammer.child("goldRevealObj_mc");

        return [createMovieLayer(scene, this.background, 0), createMovieLayer(scene, jackhammer, JACKHAMMER_DEPTH)];
    }

    setHover(isOver) {
        this.run(() => {
            const button = this.background.child("goldRevealBg_btn");
            if(button != null) {
                button.state = isOver ? "o" : "u";
            }
        });
    }

    play(penguin) {
        if(this.penguin?.isLocalPlayer()) {
            return;
        }

        this.release();
        this.penguin = penguin;
        penguin.walkingPuffle.setHidden(true);
        setMovementLocked(penguin, true);
        this.run(() => {
            this.background.gotoAndPlay(2);
            this.jackhammer.gotoAndPlay(2);
        });
    }

    tick() {
        if(this.penguin == null || this.background.frame < this.background.totalFrames) {
            return;
        }

        const isMine = this.penguin.isLocalPlayer();
        this.release();
        if(isMine) {
            this.scene.sceneManager.stop(SCENE_INTERFACE_GOLD_QUEST);
            this.scene.sceneManager.launch(SCENE_CLOSEUP_GOLD_ADOPTION);
        }
    }

    release() {
        const { penguin } = this;
        this.penguin = null;
        penguin?.walkingPuffle.setHidden(false);
        if(penguin != null) {
            setMovementLocked(penguin, false);
        }
    }
}
