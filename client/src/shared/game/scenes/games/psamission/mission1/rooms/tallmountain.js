import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

const PAN_START = 211.75;
const PAN_LAST_FRAME = 49;

export class TallMountainRoom extends MissionRoom {
    create() {
        this.width = 756;
        this.height = 989;

        // tallmountainBackground
        this.add.image(-73, -5, "tallmountainBackground");

        // bush
        const bush = this.add.sprite(936, 1401, "bush/0001");
        const bushButton = this.addHitArea(1053, 1536, "bushButtonHit");

        // tallmountainLayer32
        this.add.image(35, 1294, "tallmountainLayer32");

        const graphookguide = this.addHitArea(227, 224, "graphookguideHit", false);

        // rope
        const rope = this.add.sprite(760, 204, "rope/0001");
        rope.visible = false;
        const cliffButton = this.addHitArea(556, 304, "cliffButtonHit");

        // Creating animations starts here
        this.createSequence("bush", 2, 105, { rewind: true });
        this.createSequence("rope", 1, 135);
        // Creating animations ends here

        this.onFrame(bush, 36, () => {
            this.showMessage("tallMountain", "message3");
            this.playSound("puffle1");
        });

        this.soundOnFrames(rope, "TMsnd38", 39, 50, 59, 70, 79);

        this.soundOnFrames(rope, "hitsnow1", 109);
        this.onFrame(rope, 135, () => this.reachTop());

        // All interactive events start here
        bushButton.on("pointerover", () => this.play(bush, 2));
        bushButton.on("pointerout", () => this.goto(bush, 1));

        graphookguide.on("pointerup", () => {
            if(this.holding(ITEMS.grapplingHook)) {
                this.showMessage("tallMountain", "message2");
            }
        });

        cliffButton.on("pointerup", () => {
            if(!this.holding(ITEMS.grapplingHook)) {
                this.showMessage("tallMountain", "message1");
                return;
            }

            this.game.heldItem = ITEMS.nothing;
            this.game.vertscrollable = false;
            this.game.scrollable = false;
            this.game.lockControls(true);
            this.screen.y = -200;
            graphookguide.visible = false;
            cliffButton.visible = false;
            rope.visible = true;
            this.play(rope, 1);
        });
        // All interactive events end here
    }

    enter() {
        this.playSound("wind");
        this.game.fixedRoom = false;
        this.game.scrollable = false;
        this.game.invOn = true;
        this.screen.y = -1040;
        this.game.vertscrollable = true;
        this.game.shell.map.setVisible(true);
    }

    reachTop() {
        if(this.state.sawPuffle) {
            this.state.ending = true;
        }

        this.game.shell.map.setVisible(false);
        this.game.goToRoom("tallmountaintop");
    }
}

export class TallMountainTopRoom extends MissionRoom {
    create() {
        this.panFrame = 0;
        this.puffleEnding = this.state.ending && !this.state.savedPuffles;

        this.panLayer = this.addContainer(0, 0);
        this.target = this.panLayer;

        // scn
        this.scn = this.add.sprite(-1141, 4, "scn/0001");
        const hookBtn = this.addHitArea(989, 552, "hookBtnHit");
        const photoBtn = this.addHitArea(-394, 271, "photoBtnHit");

        // flyingPuffle
        const flyingPuffle = this.add.sprite(-392, 222, "flyingPuffle/0001");

        this.photo = this.addContainer(-45, 441, this.panLayer);
        this.photo.setScale(0.74);
        this.target = this.photo;

        // photoMc
        this.add.sprite(-352, -352, "photo/0001");

        const closePhoto = this.addHitArea(-361, -358, "closePhotoHit");

        this.target = null;
        this.photo.visible = false;

        // Creating animations starts here
        this.createSequence("scn", 1, 33);
        this.createSequence("scn", 34, 110);
        this.createSequence("scn", 111, 195);
        this.createSequence("scn", 196, 220);
        this.createAnimation("flyingPuffle", 43, 0);
        // Creating animations ends here

        this.showOnFrames(this.scn, hookBtn, 1, 33);
        this.showOnFrames(this.scn, photoBtn, 195);
        this.showOnFrames(this.scn, flyingPuffle, 1, 35);
        this.onFrame(this.scn, 33, () => this.reachTop(hookBtn));
        this.onFrame(this.scn, 68, () => {
            this.panFrame = 1;
        });
        this.onFrame(this.scn, 195, () => this.game.shell.questions.open("savePuffles"));
        this.onFrame(this.scn, 220, () => {
            this.state.auntArcticMode = 2;
            this.game.goToRoom("auntarctic");
        });

        // All interactive events start here
        hookBtn.on("pointerup", () => {
            if(this.state.ending && !this.state.savedPuffles) {
                return;
            }

            this.game.putItemInInventory(ITEMS.grapplingHook);
            this.game.goToRoom("tallmountain");
            this.game.invOn = true;
            this.game.shell.map.setVisible(true);
            this.game.lockControls(false);
        });

        photoBtn.on("pointerup", () => {
            this.photo.visible = true;
        });

        closePhoto.on("pointerup", () => {
            this.photo.visible = false;
        });
        // All interactive events end here

        flyingPuffle.visible = this.puffleEnding;
        if(this.puffleEnding) {
            flyingPuffle.play("tallmountaintop/flyingPuffle");
        }

        this.play(this.scn, 1);
    }

    enter() {
        this.game.fixedRoom = false;
        this.game.scrollable = false;
        this.game.invOn = true;
        if(this.puffleEnding) {
            return;
        }

        this.showMessage("tallMountain", "message4");
        this.game.shell.map.setVisible(false);
        this.game.invOn = false;
    }

    reachTop(hookBtn) {
        if(!this.puffleEnding) {
            return;
        }

        this.game.shell.questions.open("foundPuffle");
        hookBtn.disableInteractive();
    }

    continueScene() {
        this.photo.visible = false;
        this.play(this.scn, currentFrame(this.scn) + 1);
    }

    tick() {
        if(this.panFrame === 0 || this.panFrame === PAN_LAST_FRAME) {
            return;
        }

        this.panFrame++;
        this.panLayer.x = (panPosition(this.panFrame) - PAN_START) * 2;
        if(this.panFrame === PAN_LAST_FRAME) {
            this.continueScene();
        }
    }
}

function panPosition(frame) {
    if(frame <= 16) {
        const progress = (frame - 1) / 15;

        return PAN_START + 196.3 * (progress + progress * progress) / 2;
    }

    if(frame <= 31) {
        const progress = (frame - 17) / 14;

        return 433.35 + 171 * (1 - (1 - progress) * (1 - progress));
    }

    return 604.35;
}
