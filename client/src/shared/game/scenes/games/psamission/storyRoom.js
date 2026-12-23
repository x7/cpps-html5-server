import { COMMON_ITEMS } from "./missionItems.js";
import { currentFrame, frameNumber } from "./missionLayer.js";
import { MissionRoom } from "./missionRoom.js";

export class StoryRoom extends MissionRoom {
    gotoCharacter(name, frame) {
        const character = this.characters[name];
        if(character == null || this.findFrame(character, frame) === currentFrame(character)) {
            return;
        }

        super.gotoCharacter(name, frame);
        if(this.busyPoses?.includes(frame)) {
            this.game.lockControls(true);
        }
    }

    createFilm(clip, pose, length) {
        this.createAnimation(`${clip}/${frameNumber(pose)}`, length, 0);
    }

    soundOnPose(sprite, pose, sound, ...ticks) {
        for(const tick of ticks) {
            this.onLoopFrame(sprite, sprite.labels[pose], tick, () => this.playSound(sound));
        }
    }

    onPoseEnd(sprite, pose, tick, callback) {
        this.onLoopFrame(sprite, sprite.labels[pose], tick, callback);
    }

    chatTo(character, line, screenX) {
        this.scrollTo(screenX);
        this.startDialog(character, line);
    }

    panScreen(distance, frames) {
        const { screen } = this;
        this.scene.tweens.add({ targets: screen, x: screen.x - distance * 2, duration: frames * 1000 / 24 });
    }

    useItem(item, onUse, showHint) {
        if(this.holding(item)) {
            this.game.heldItem = COMMON_ITEMS.nothing;
            onUse();

            return;
        }

        if(this.emptyHanded) {
            showHint();
            return;
        }

        this.showMessage("misc", "message8");
    }
}
