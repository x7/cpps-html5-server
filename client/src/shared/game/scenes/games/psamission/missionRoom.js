import { COMMON_ITEMS } from "./missionItems.js";
import { currentFrame, frameNumber, MissionLayer } from "./missionLayer.js";

export class MissionRoom extends MissionLayer {
    constructor(scene, name, container) {
        super(scene, name, container);
        this.width = 760;
        this.height = 480;
        this.loops = false;
        this.still = false;
        this.characters = {};
        this.anchors = {};
        this.useLayers(this.constructor.extraLayers(this.state));
    }

    static extraLayers() {
        return [];
    }

    get state() {
        return this.game.state;
    }

    get screen() {
        return this.game.shell.screen;
    }

    useLayers(names) {
        this.extraTextures = names.map((name) => this.scene.assetKey + name);
    }

    swapLayers(names, onReady) {
        const oldTextures = this.extraTextures;
        this.scene.loadLayers(names, () => {
            if(this.scene.room !== this) {
                return;
            }

            this.useLayers(names);
            onReady();
            this.scene.unloadTextures(oldTextures.filter((key) => !this.extraTextures.includes(key)));
        });
    }

    create() {}

    enter() {
        this.game.fixedRoom = false;
        this.game.scrollable = !this.still;
        this.game.invOn = true;
    }

    tick() {}

    startDialog(character, line) {
        this.game.talk.startDialog(character, line);
    }

    startDialogAfter(delay, character, line) {
        this.game.lockControls(true);
        this.scene.time.delayedCall(delay, () => this.startDialog(character, line));
    }

    showMessage(group, key) {
        this.game.showMessage(group, key);
    }

    get emptyHanded() {
        return this.game.emptyHanded;
    }

    holding(item) {
        return this.game.heldItem === item;
    }

    takeItem(item, stateKey, ...objects) {
        if(!this.game.swapItem(1, item)) {
            return;
        }

        this.state[stateKey] = true;
        this.showObjects(objects, false);
    }

    putDown(item) {
        return this.game.swapItem(item, COMMON_ITEMS.nothing);
    }

    createPoses(name, length, poses, introLength = 0) {
        for(const pose of poses) {
            const clip = `${name}/${frameNumber(pose)}`;
            if(introLength > 0) {
                this.createLoopWithIntro(clip, introLength, length);
                continue;
            }

            this.createAnimation(clip, length);
        }
    }

    showObjects(objects, visible) {
        for(const object of objects) {
            object.visible = visible;
        }
    }

    gotoCharacter(name, frame) {
        const character = this.characters[name];
        if(character != null && frame != null) {
            this.goto(character, frame);
        }
    }

    anchorOf(name) {
        const character = this.characters[name];

        return character == null ? null : this.anchorAt(name, currentFrame(character));
    }

    anchorAt(name, frame) {
        const anchors = this.anchors[name];
        if(anchors == null) {
            return null;
        }

        const anchor = anchors.findLast((point) => point.frame <= frame) ?? anchors[0];
        const x = anchor.x + this.screen.x;

        return { x: this.loops && x < 0 ? x + this.width * 2 : x, y: anchor.y + this.screen.y };
    }

    hoverCursor(hit, cursorFrame) {
        const cursor = this.game.shell.cursor;
        hit.on("pointerover", () => cursor.show(cursorFrame));
        hit.on("pointerout", () => cursor.show("none"));
    }

    exitButton(hit, cursorFrame, onRelease) {
        this.hoverCursor(hit, cursorFrame);
        hit.on("pointerup", () => {
            this.game.shell.cursor.show("none");
            onRelease();
        });
    }

    closeUpExits([left, right, ...others], onRelease) {
        this.exitButton(left, "left", onRelease);
        this.exitButton(right, "right", onRelease);
        for(const exit of others) {
            this.exitButton(exit, "up", onRelease);
        }
    }

    talkTo(character, line, screenX) {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        this.scrollTo(screenX);
        this.startDialog(character, line);
    }

    heldAction(group, actions, fallbackKey) {
        const action = actions[this.game.heldItem] ?? fallbackKey;
        if(typeof action === "function") {
            action();
            return;
        }

        this.showMessage(group, action);
    }

    moveTo(object, x, y) {
        object.homeX = x;
        object.setPosition(x, y);
    }

    wrapAround() {
        if(!this.loops) {
            return;
        }

        const left = -this.screen.x;
        for(const object of this.container.list) {
            object.homeX ??= object.x;
            object.x = object.homeX;
            const { start, end } = this.drawnEdges(object);
            if(object.x + end < left) {
                object.x += this.width * 2;
            }

            if(object.x + start > left + 1520) {
                object.x -= this.width * 2;
            }
        }
    }

    drawnEdges({ frame, scaleX, displayWidth, displayOriginX }) {
        if(frame == null) {
            return { start: 0, end: displayWidth };
        }

        const start = (frame.x - displayOriginX) * scaleX;

        return { start: start, end: start + frame.width * scaleX };
    }

    showScene(name) {
        const shown = this.scenes[name];
        for(const object of Object.values(this.scenes).flat()) {
            object.visible = shown.includes(object);
            this.refresh(object);
        }

        this.sceneName = name;
        this.sceneEntered(name, shown);
    }

    sceneEntered() {}

    scrollTo(x) {
        this.screen.x = x * 2;
    }
}
