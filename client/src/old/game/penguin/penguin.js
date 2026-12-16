import { createChatBubble, createEmoteBubble } from "./chatBubble.js";
import { openPlayerCard } from "../scenes/interfaces/playercard/playerCardHelper.js";
import { addChatLogMessage } from "../scenes/interfaces/chatlog/chatLogHelper.js";
import { BasePenguin } from "../../../shared/game/penguin/basePenguin.js";
import { WORLD_SLOTS, loadClothingTexture } from "../../../shared/game/penguin/clothingHelper.js";
import { SnowballManager } from "../../../shared/game/penguin/snowballManager.js";
import { advanceTick, getSubFrame } from "../../../shared/game/penguin/frameHelper.js";
import { getDisplayName } from "../../../shared/game/penguin/displayNames.js";
import { loadSpecialMove, playSpecialMove } from "../../../shared/game/penguin/penguinActions.js";
import { setPenguinInteractive } from "../../../shared/game/penguin/penguinHitArea.js";
import { findSpecialMove } from "../../../shared/game/penguin/specialMoves.js";
import specialMoves from "../gamedata/penguin/specialMoves.json";
import { ACTIONS, getFrameAnimation } from "./penguinAnimations.js";
import { getPoseAtAngle, getSittingFrame, getStandingFrame, getThrowFrame, isPose, isThrowFrame } from "./penguinFrames.js";

const PENGUIN_COLORS = {
    1: 0x003366,
    2: 0x009900,
    3: 0xff3299,
    4: 0x333333,
    5: 0xcc0000,
    6: 0xff6500,
    7: 0xffcc00,
    8: 0x650099,
    9: 0x996600,
    10: 0xff6565,
    11: 0x006600,
    12: 0x0099cc,
    13: 0x8ae302,
    14: 0x93a0a4,
    15: 0x02a797
};

export const SIT_PREFIX = "sit_";

const BUBBLE_TIME = 5200;
const THROW_RELEASE_FRAME = 20;

const HERBERT = "herbert";
const HERBERT_THROW_RELEASE_FRAME = 60;
const HERBERT_BUBBLE_Y = -57;

const SNOWBALL_STYLE = {
    texture: "chat",
    shadow: "chat/ballShadow",
    ball: "chat/ball",
    landed: "chat/ballLanded",
    landOrigin: { x: 0.5, y: 0.33 }
};

export class Penguin extends BasePenguin {
    constructor(username) {
        super(username);
        this.pose = "down";
        this.actionFrame = null;
        this.actionName = null;
        this.bodyKey = "penguin";
        this.chatBubble = null;
        this.bubbleTimer = null;
        this.snowballManager = null;
    }

    createPenguin(scene, x, y) {
        const scale = 0.87;
        const labelDepth = 1000000;

        this.deletePenguin();

        const shadow = scene.add.image(0, 0, "penguin", "penguin/shadow");
        this.penguinContainer = scene.add.container(x, y, [shadow]);
        this.penguinContainer.setScale(scale);

        if(this.isLocalPlayer()) {
            const ring = scene.add.image(0, 0, "penguin", "penguin/ring");
            this.penguinContainer.add(ring);
        }

        this.body = scene.add.sprite(0, 0, "penguin", "penguin/body/0");
        this.body.setTint(getColorTint(this.color));
        this.overlay = scene.add.sprite(0, 0, "penguin", "penguin/overlay/0");
        this.penguinContainer.add([this.body, this.overlay]);
        this.createClothing(scene);
        this.loadSpecialBody(scene);

        setPenguinInteractive(this.body);
        this.body.on("pointerup", () => {
            openPlayerCard(this.getUsername());
        });

        this.body.on("animationcomplete", () => {
            if(this.body.anims.nextAnim != null) {
                return;
            }

            this.onActionComplete();
        });

        const nickname = scene.add.text(0, 27, getDisplayName(this.username), { fontFamily: "Arial", fontSize: "24px", color: "#000000" });
        nickname.setOrigin(0.5, 0);
        this.labels = scene.add.container(x, y, [nickname]);
        this.labels.setDepth(labelDepth);
        this.bubbles = scene.add.container(x, y);
        this.bubbles.setDepth(labelDepth + 1);

        this.snowballManager = new SnowballManager(scene, this, SNOWBALL_STYLE);

        this.updateDepth();
        this.setPose("down");
    }

    deletePenguin() {
        if(this.penguinContainer == null) {
            return;
        }

        this.removeChatBubble();
        this.freeClock?.remove();
        this.penguinContainer.destroy();
        this.labels.destroy();
        this.bubbles.destroy();
        this.penguinContainer = null;
        this.labels = null;
        this.bubbles = null;
    }

    showChat(message, part = 0, onPart = null) {
        const parts = message.split("|");
        onPart?.(parts[part]);
        addChatLogMessage(getDisplayName(this.username), parts[part]);

        const bubble = createChatBubble(this.labels.scene, parts[part]);

        this.setChatBubble(bubble, () => {
            if(part + 1 < parts.length) {
                this.showChat(message, part + 1, onPart);
                return;
            }

            this.removeChatBubble();
        });
    }

    showBannedChat(message) {
        this.setChatBubble(createChatBubble(this.labels.scene, message, true));
    }

    showEmote(emote) {
        this.setChatBubble(createEmoteBubble(this.labels.scene, emote));
    }

    setChatBubble(bubble, onDone = () => this.removeChatBubble()) {
        this.removeChatBubble();
        this.chatBubble = bubble;
        bubble.y = this.hasSpecialBody() ? HERBERT_BUBBLE_Y : 0;
        this.bubbles.add(bubble);
        this.bubbleTimer = this.labels.scene.time.delayedCall(BUBBLE_TIME, onDone);
    }

    removeChatBubble() {
        if(this.chatBubble == null) {
            return;
        }

        this.bubbleTimer.remove();
        this.chatBubble.destroy();
        this.chatBubble = null;
    }

    getPoseToPointer(pointer) {
        return this.getPose(pointer.worldX, pointer.worldY + 80);
    }

    getPose(x, y) {
        return getPoseAtAngle(this.getAngle(x, y));
    }

    getAngle(x, y) {
        const distanceX = x - this.getX();
        const distanceY = y - this.getY();
        const degrees = Math.atan2(distanceY, distanceX) * 180 / Math.PI;

        let angle = Math.trunc(degrees - 90);
        if(angle < 0) {
            angle += 360;
        }

        return angle;
    }

    setPose(pose) {
        this.pose = pose;
        this.actionFrame = null;
        this.playFrame(getStandingFrame(pose));
    }

    sitDown(pose) {
        this.startAction(getSittingFrame(pose));
        this.pose = pose;
    }

    playAction(name) {
        this.startNamedAction(name);
    }

    startNamedAction(name) {
        this.startAction(ACTIONS[name].frame);
        this.actionName = name;

        const specialMove = this.bodyKey === "penguin" ? findSpecialMove(specialMoves[name], this.items) : null;
        if(specialMove == null) {
            return;
        }

        loadSpecialMove(this.body.scene, specialMove.frame, (move) => {
            if(this.body?.scene != null && this.actionName === name) {
                playSpecialMove(this.body, this.overlay, move, ACTIONS[name].repeat);
            }
        });
    }

    refreshAction() {
        if(this.actionName == null || !this.isPlayingAction()) {
            return;
        }

        this.startNamedAction(this.actionName);
    }

    playAnimation(key) {
        const pose = key.startsWith(SIT_PREFIX) ? key.slice(SIT_PREFIX.length) : null;
        if(isPose(pose)) {
            this.sitDown(pose);
            return;
        }

        if(Object.hasOwn(ACTIONS, key)) {
            this.playAction(key);
        }
    }

    restoreState(pose, animation) {
        if(isPose(pose)) {
            this.setPose(pose);
        }

        if(animation != null) {
            this.playAnimation(animation.animationKey);
        }
    }

    startAction(frame) {
        this.penguinContainer.scene.movementManager.stopForAction(this);
        this.actionFrame = frame;
        this.actionName = null;
        this.playFrame(frame);
    }

    isPlayingAction() {
        return this.actionFrame != null;
    }

    throwSnowball(x, y) {
        this.startAction(getThrowFrame(this.getAngle(x, y)));
        this.snowballManager.throwSnowball(x, y);
    }

    isThrowing() {
        return isThrowFrame(this.actionFrame);
    }

    onActionComplete() {
        this.setPose("down");
    }

    loadSpecialBody(scene) {
        if(!this.hasSpecialBody()) {
            return;
        }

        loadClothingTexture(scene, HERBERT, "assets/penguin/herbert/herbert.json", "assets/penguin/herbert", () => {
            if(this.body == null || this.body.scene == null) {
                return;
            }

            this.bodyKey = HERBERT;
            this.body.clearTint();
            this.overlay.visible = false;
            this.playFrame(this.actionFrame ?? getStandingFrame(this.pose));
            this.syncClothing();
        });
    }

    hasSpecialBody() {
        return this.username.toLowerCase() === HERBERT;
    }

    getThrowReleaseFrame() {
        return this.bodyKey === HERBERT ? HERBERT_THROW_RELEASE_FRAME : THROW_RELEASE_FRAME;
    }

    playFrame(frame) {
        const key = this.bodyKey;
        const scene = this.body.scene;
        if(!scene.textures.get(key).has(`${key}/body/${frame - 1};1`)) {
            this.body.stop();
            this.overlay.stop();
            this.body.setTexture(key, `${key}/body/${frame - 1}`);
            this.overlay.setFrame(`penguin/overlay/${frame - 1}`);
            this.syncClothing();
            return;
        }

        this.body.play(getFrameAnimation(scene, key, "body", frame));
        this.overlay.play(getFrameAnimation(scene, "penguin", "overlay", frame));
    }

    restartClothing() {
        if(getSubFrame(this.body.frame.name) === 1) {
            this.itemTick = { pose: null, count: 1 };
        }

        this.syncClothing();
    }

    syncClothing() {
        this.itemTick = advanceTick(this.itemTick, this.body);
        for(const slot of WORLD_SLOTS) {
            this.syncSlot(this.clothing[slot]);
        }
    }

    setColor(color) {
        this.color = color;
        this.body?.setTint(getColorTint(color));
    }
}

export function getColorTint(color) {
    return PENGUIN_COLORS[color] ?? PENGUIN_COLORS[1];
}
