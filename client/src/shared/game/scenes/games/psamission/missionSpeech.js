import { MissionLayer } from "./missionLayer.js";

const LINE_HEIGHT = 44;
const MIDDLE_STEP = 40;
const PART_Y = -106;
const MIDDLE_HEIGHT = 80;
const TOP_HEIGHT = 56;
const BELOW_Y = 108;
const BELOW_TEXT_Y = 88;
const BOX_Y = 118;
const AVATAR_Y = 148;

export class MissionSpeech extends MissionLayer {
    create() {
        this.keyOff = true;
        this.listening = false;
        this.shownDownTime = -1;
        this.bubbles = {};
        this.createBubbles();

        this.container.visible = false;
        this.scene.input.on("pointerdown", this.onPointerDown, this);
        this.scene.input.keyboard.on("keyup", this.onKeyUp, this);
    }

    createBubbles() {
        // speech
        this.bubbles[1] = this.createBubble({ bottom: "bubbleBottom", bottomX: -383, topX: -383, textX: -370 });

        // speech2
        this.bubbles[2] = this.createBubble({ bottom: "bubbleBottom", bottomX: 385, topX: 385, textX: -370, flipBottom: true, flipTop: true });

        // speech3
        this.bubbles[3] = this.createBubble({ bottom: "bubbleBottomWide", bottomX: -63, topX: 705, textX: -50, flipTop: true });

        // speech4
        this.bubbles[4] = this.createBubble({ bottom: "bubbleBottomWide", bottomX: 55, topX: 55, textX: -698, flipBottom: true, flipTop: true });

        // speech5
        this.bubbles[5] = this.createBubble({ bottom: "bubbleBottomWide", bottomX: 55, topX: 55, textX: -698, flipBottom: true, flipTop: true });
        this.turnOver(this.bubbles[5]);
    }

    turnOver(bubble) {
        bubble.isBelow = true;
        bubble.text.y = BELOW_TEXT_Y;
        bubble.bottom.setY(BELOW_Y + 3).scaleY = -1;
        bubble.top.scaleY = -1;
    }

    createBubble(layout) {
        const bubble = this.addContainer(0, 0);
        this.target = bubble;

        const bottom = this.addPart(layout.bottom, layout.bottomX, PART_Y - 3, layout.flipBottom);
        const middle = this.addPart("bubbleMiddle", layout.topX, PART_Y - MIDDLE_HEIGHT, layout.flipTop);
        const top = this.addPart("bubbleTop", layout.topX, PART_Y - TOP_HEIGHT, layout.flipTop);
        const text = this.addText(layout.textX, -152, "", { font: "cpCCComicrazyBoldItal", size: 36, color: "#003366", align: "center", width: 1064, wrap: true });
        text.scaleX = 0.7;

        this.target = null;
        bubble.visible = false;

        return { container: bubble, bottom: bottom, middle: middle, top: top, text: text };
    }

    addPart(frame, x, y, flipped) {
        const part = this.add.image(flipped ? x + 3 : x - 3, y, frame);
        part.scaleX = flipped ? -1 : 1;

        return part;
    }

    show(text, bubbleNumber = 1) {
        const bubble = this.bubbles[bubbleNumber];
        for(const item of Object.values(this.bubbles)) {
            item.container.visible = item === bubble;
        }

        bubble.text.setText(text);
        this.layout(bubble);
        this.container.visible = text !== "";
        this.listening = true;
        this.shownDownTime = this.scene.input.activePointer.downTime;
    }

    layout(bubble) {
        const lines = Math.max(bubble.text.getWrappedText().length, 1);
        const stretch = (lines - 1) * MIDDLE_STEP;
        const scaleY = stretch / MIDDLE_HEIGHT;
        bubble.middle.visible = stretch > 0;
        bubble.middle.scaleY = scaleY;
        if(bubble.isBelow) {
            bubble.middle.y = BELOW_Y;
            bubble.top.y = BELOW_Y + TOP_HEIGHT + stretch;

            return;
        }

        bubble.text.y = -90 - lines * LINE_HEIGHT;
        bubble.middle.y = PART_Y - MIDDLE_HEIGHT * scaleY;
        bubble.top.y = PART_Y - TOP_HEIGHT - stretch;
    }

    hide() {
        this.container.visible = false;
        this.listening = false;
    }

    follow(anchor) {
        this.container.setPosition(anchor.x, anchor.y - 40);
    }

    onPointerDown(pointer) {
        if(!this.listening || this.game.talk.lockConv || pointer.downTime === this.shownDownTime) {
            return;
        }

        this.game.talk.advance();
    }

    pressSpace() {
        if(!this.listening || this.game.talk.lockConv || !this.keyOff) {
            return;
        }

        this.keyOff = false;
        this.game.talk.advance();
    }

    onKeyUp() {
        this.keyOff = true;
    }
}

export class MissionPhoneMessage extends MissionSpeech {
    createBubbles() {
        // phoneMessage
        this.box = this.scene.add.graphics();
        this.container.add(this.box);

        // avatar
        this.avatar = this.add.sprite(270, 148, `${this.game.mission.phoneAvatar}/0001`);

        // phoneText
        const text = this.addText(479, 148, "", { font: "cpCCComicrazyBoldItal", size: 36, color: "#000066", align: "center", width: 1230, wrap: true, lineSpacing: -4 });
        text.scaleX = 0.7;
        text.setShadow(0, 0, "#ffffff", 8, false, true);

        this.bubbles[1] = { container: text, text: text };
    }

    show(text, bubbleNumber) {
        super.show(text, bubbleNumber);
        const { avatar } = this;
        const height = this.bubbles[1].text.height + 90;
        const space = height - avatar.height;
        avatar.artTop ??= avatar.y - AVATAR_Y;
        avatar.y = BOX_Y + avatar.artTop + Math.round(space > 0 ? space / 2 : space);
        this.box.clear();
        this.box.fillStyle(0x006db5, 0.8);
        this.box.lineStyle(6, 0x000066);
        this.box.fillRoundedRect(250, BOX_Y, 1120, height, 20);
        this.box.strokeRoundedRect(250, BOX_Y, 1120, height, 20);
    }

    layout() {
        this.goto(this.avatar, this.game.mission.phonePose ?? 2);
    }

    follow() {}
}

export class MissionMessageBox extends MissionLayer {
    create() {
        this.framesLeft = 0;
        this.shownDownTime = -1;

        // errorTxt
        this.errorTxt = this.addText(-128, -601, "", { font: "cpCCComicrazyBoldItal", size: 36, color: "#ffb409", align: "center", width: 1223, wrap: true, lineSpacing: 6 });
        this.errorTxt.scaleX = 0.8;
        this.errorTxt.setStroke("#000000", 4);

        this.container.visible = false;
        this.scene.input.on("pointerdown", this.onPointerDown, this);
    }

    show(text) {
        this.errorTxt.setText(text);
        this.framesLeft = 121;
        this.container.visible = true;
        this.shownDownTime = this.scene.input.activePointer.downTime;
    }

    hide() {
        this.framesLeft = 0;
        this.container.visible = false;
    }

    onPointerDown(pointer) {
        if(pointer.downTime !== this.shownDownTime) {
            this.hide();
        }
    }

    tick() {
        if(this.framesLeft === 0) {
            return;
        }

        this.framesLeft--;
        if(this.framesLeft === 0) {
            this.hide();
        }
    }
}
