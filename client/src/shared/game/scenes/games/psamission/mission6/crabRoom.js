import { currentFrame } from "../missionLayer.js";
import { MissionRoom } from "../missionRoom.js";

const WALK_SOUND_FRAMES = [13, 21, 47, 55, 81, 89];

export class CrabRoom extends MissionRoom {
    watchForCrab(crab, { left = -Infinity, right = Infinity, screenX, seenFrame, seenIn, onSeen }) {
        this.crab = crab;
        this.crabRange = { left: left, right: right, screenX: screenX };
        this.crabWaiting = !this.state[seenIn[0]];
        crab.visible = this.crabWaiting;
        if(!this.crabWaiting) {
            crab.stop();
            return;
        }

        this.goto(crab, 1);
        this.onFrame(crab, seenFrame, () => {
            for(const place of seenIn) {
                this.state[place] = true;
            }

            this.game.lockControls(false);
            onSeen?.();
        });
    }

    addWalkSound(crab) {
        for(const frame of WALK_SOUND_FRAMES) {
            this.onLoopFrame(crab, 1, frame, () => this.playSound("crabWalk"));
            this.onFrame(crab, frame, () => this.playSound("crabWalk"));
        }
    }

    tick() {
        if(!this.crabWaiting) {
            return;
        }

        const { left, right, screenX } = this.crabRange;
        const x = this.screen.x / 2;
        if(x > left && x < right) {
            this.crabWaiting = false;
            this.runCrab(screenX);
        }
    }

    runCrab(screenX) {
        if(screenX != null) {
            this.scrollTo(screenX);
        }

        this.game.lockControls(true);
        this.play(this.crab, 2, () => {
            this.crab.visible = currentFrame(this.crab) === 1;
        });
    }
}
