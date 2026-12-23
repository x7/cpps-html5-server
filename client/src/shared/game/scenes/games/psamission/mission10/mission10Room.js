import { StoryRoom } from "../storyRoom.js";

export class Mission10Room extends StoryRoom {
    enter() {
        super.enter();
        const { solarInstalled, trapSet, jetPackGuyAirborne, seenKlutzy, seeKlutzy } = this.state;
        if(!solarInstalled || !trapSet || !jetPackGuyAirborne || seenKlutzy || seeKlutzy) {
            return;
        }

        this.state.seeKlutzy = true;
        this.scene.time.delayedCall(500, () => this.game.ringPhone("jpgPhone", 1));
    }
}

export class PuzzleRoom extends StoryRoom {
    enter() {
        super.enter();
        this.game.invOn = false;
        this.game.mapOn = false;
        this.game.codeOn = false;
    }

    addDropArea(onDrop) {
        // dropArea
        const dropArea = this.addZone(0, 0, 1520, 960);
        dropArea.visible = false;
        dropArea.on("pointerdown", onDrop);
        dropArea.on("pointerup", () => dropArea.setVisible(this.held != null));
        this.dropArea = dropArea;
        this.held = null;
    }

    hold(piece) {
        this.held = piece;
        this.dropArea.visible = true;
        this.container.bringToTop(this.dropArea);
    }

    leave(room, x) {
        this.game.mapOn = true;
        this.game.codeOn = true;
        this.game.goToRoom(room, x);
    }

    leaveSolved(delay, room, x) {
        this.game.lockControls(true);
        this.scene.time.delayedCall(delay, () => {
            this.game.lockControls(false);
            this.leave(room, x);
        });
    }
}
