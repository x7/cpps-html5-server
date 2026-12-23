import { ITEMS } from "./items.js";
import { StoryRoom } from "../storyRoom.js";

export const SLED_LOOP = 450;
const PATH_ENDS = {
    1: { room: "mazepopcorn", x: -1380 },
    2: { room: "mazeend", x: -1570 },
    3: { room: "mazeriver", x: 0 }
};

export class Mission11Room extends StoryRoom {
    enter() {
        super.enter();
        if(this.state.giftRookie) {
            this.callAgentBack();
        }
    }

    callAgentBack() {
        const { state } = this;
        if(!state.jpgIntro || !state.haveCorn || state.receivedMessage) {
            return;
        }

        state.receivedMessage = true;
        this.game.ringPhone("GPhone", 1);
    }

    playSledFilm(film, clip, startFrame) {
        const loop = `${this.key}/${clip}`;
        film.off("animationcomplete");
        if(startFrame >= SLED_LOOP) {
            film.play({ key: loop, startFrame: startFrame - SLED_LOOP });
            return;
        }

        film.play({ key: `${loop}/from0001`, startFrame: startFrame - 1 });
        film.once("animationcomplete", () => film.play(loop));
    }

    lookAt(button, group, message) {
        button.on("pointerup", () => {
            if(!this.emptyHanded) {
                this.showMessage("misc", "message8");
                return;
            }

            this.showMessage(group, message);
        });
    }

    takeCorn(corn, stateKey) {
        this.takeItem(ITEMS.corn, stateKey, corn);
        if(!this.state[stateKey]) {
            return;
        }

        this.state.haveCorn = true;
        this.showMessage("giftShopOffice", "message6");
    }

    setUpWater(water, waterButton, screenX) {
        this.showOnFrames(water, waterButton, 1);
        this.soundOnPose(water, "filling", "pop", 3, 60);
        this.onPoseEnd(water, "filling", 60, () => {
            this.game.lockControls(false);
            this.game.heldItem = ITEMS.canWithWater;
        });
        waterButton.on("pointerup", () => this.fillCan(water, screenX));
        waterButton.visible = this.state.haveCan;
    }

    fillCan(water, screenX) {
        if(this.emptyHanded) {
            this.showMessage("beach", "message20");
            return;
        }

        if(!this.holding(ITEMS.can)) {
            this.showMessage("misc", "message8");
            return;
        }

        this.game.heldItem = ITEMS.nothing;
        this.game.lockControls(true);
        this.scrollTo(screenX);
        this.goto(water, "filling");
    }
}

export class MazePathRoom extends Mission11Room {
    get choices() {
        return this.state.mazeChoices[this.state.currentPath];
    }

    get path() {
        return this.state.mazePaths[this.state.currentPath];
    }

    get wrongTurn() {
        return this.choices.findIndex((choice, idx) => choice !== this.path[idx]);
    }

    turn(direction) {
        const { choices, path, state } = this;
        choices.push(direction);
        const { wrongTurn } = this;
        if(wrongTurn >= 0 && choices.length === wrongTurn + 3) {
            this.restartPath();
            return;
        }

        if(wrongTurn >= 0 || choices.length < path.length) {
            this.enterMaze(-1380);
            return;
        }

        const { room, x } = PATH_ENDS[state.currentPath];
        this.game.goToRoom(room, x);
    }

    goBack() {
        if(this.choices.length === 0 || this.wrongTurn >= 0) {
            this.restartPath();
            return;
        }

        this.choices.pop();
        this.enterMaze(-70);
    }

    startPath(number) {
        this.state.currentPath = number;
        this.enterMaze(-1380);
    }

    restartPath() {
        const { state } = this;
        state.mazeChoices[state.currentPath] = [];
        if(state.currentPath === 1) {
            this.game.goToRoom("mineshack", -1200);
            return;
        }

        this.game.goToRoom("mazepopcorn", -210);
    }

    enterMaze(x) {
        this.game.curLocation = "mineshack";
        this.game.goToRoom("maze", x);
    }
}

export class CloseUpRoom extends Mission11Room {
    enter() {
        super.enter();
        this.game.invOn = false;
        this.game.codeOn = false;
    }

    leave(room, x) {
        this.game.mapOn = true;
        this.game.goToRoom(room, x);
    }
}
