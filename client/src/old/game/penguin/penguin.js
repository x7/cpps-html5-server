import { createChatBubble, createEmoteBubble } from "./chatBubble.js";
import SnowballManager from "./snowballManager.js";
import { openPlayerCard } from "../scenes/interfaces/playercard/playerCardHelper.js";
import { addChatLogMessage } from "../scenes/interfaces/chatlog/chatLogHelper.js";
import { WORLD_SLOTS, getEmptyItems, loadSpriteItem, loadClothingTexture } from "./penguinClothing.js";
import { advanceTick, createFreeItemClock, getItemFrameFor, getSubFrame } from "../../../shared/game/penguin/frameHelper.js";
import { getDisplayName } from "../../../shared/game/penguin/displayNames.js";
import { getSecretFrame } from "../../../shared/game/penguin/frameHacks.js";
import { hasActionArt, loadSecretAction, playSecretAction } from "../../../shared/game/penguin/penguinActions.js";
import { setPenguinInteractive } from "../../../shared/game/penguin/penguinHitArea.js";
import frameHacks from "../gamedata/penguin/frameHacks.json";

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

const POSE_FRAMES = { down: 1, bottom_left: 2, left: 3, top_left: 4, up: 5, top_right: 6, right: 7, bottom_right: 8 };
const SIT_FRAME_OFFSET = 16;
const THROW_FRAMES = [27, 28, 29, 30];
const BUBBLE_DURATION = 125 * 1000 / 24;

export const SIT_PREFIX = "sit_";

const SPECIAL_BODIES = { "herbert": { key: "herbert", throwFrame: 60, bubbleY: -57 } };
const THROW_RELEASE_FRAME = 20;

const ACTIONS = {
    wave: { frame: 25, repeat: 0, loopFrom: 5, extraLoops: 3 },
    dance: { frame: 26, repeat: -1 }
};

export class Penguin {
    constructor(username) {
        this.username = username;
        this.color = 1;
        this.member = true;
        this.membershipBadge = 1;
        this.items = getEmptyItems();
        this.clothing = {};
        this.itemTick = { pose: null, count: 1 };
        this.pose = "down";
        this.actionFrame = null;
        this.penguinContainer = null;
        this.labels = null;
        this.bubbleLayer = null;
        this.body = null;
        this.overlay = null;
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
        this.bubbleLayer = scene.add.container(x, y);
        this.bubbleLayer.setDepth(labelDepth + 1);

        this.snowballManager = new SnowballManager(scene, this);

        this.updateDepth();
        this.setPose("down");
    }

    setVisible(visible) {
        if(this.penguinContainer == null) {
            return;
        }

        this.penguinContainer.visible = visible;
        this.labels.visible = visible;
        this.bubbleLayer.visible = visible;
        this.body.input.enabled = visible;
    }

    deletePenguin() {
        if(this.penguinContainer == null) {
            return;
        }

        this.removeChatBubble();
        this.freeClock?.remove();
        this.penguinContainer.destroy();
        this.labels.destroy();
        this.bubbleLayer.destroy();
        this.penguinContainer = null;
        this.labels = null;
        this.bubbleLayer = null;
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
        bubble.y = SPECIAL_BODIES[this.username.toLowerCase()]?.bubbleY ?? 0;
        this.bubbleLayer.add(bubble);
        this.bubbleTimer = this.labels.scene.time.delayedCall(BUBBLE_DURATION, onDone);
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
        const poses = Object.keys(POSE_FRAMES);
        const idx = Math.round(this.getAngle(x, y) / 45) % poses.length;

        return poses[idx];
    }

    getAngle(x, y) {
        const dx = x - this.getX();
        const dy = y - this.getY();
        const degrees = Math.atan2(dy, dx) * 180 / Math.PI;

        let angle = Math.trunc(degrees - 90);
        if(angle < 0) {
            angle += 360;
        }

        return angle;
    }

    setPose(pose) {
        this.pose = pose;
        this.actionFrame = null;
        this.playFrame(POSE_FRAMES[pose]);
    }

    sitDown(pose) {
        this.startAction(POSE_FRAMES[pose] + SIT_FRAME_OFFSET);
        this.pose = pose;
    }

    playAction(name) {
        this.startNamedAction(name);
    }

    startNamedAction(name) {
        const frame = ACTIONS[name].frame;
        this.startAction(frame);
        this.actionName = name;

        const secret = this.getSecretAction(frame);
        if(secret == null) {
            return;
        }

        loadSecretAction(this.body.scene, secret, loadClothingTexture, (key, loopFrom) => {
            if(this.body?.scene == null || this.actionName !== name) {
                return;
            }

            playSecretAction(this.body, this.overlay, key, secret, loopFrom, ACTIONS[name].repeat);
        });
    }

    refreshAction() {
        if(this.actionName == null || !this.isPlayingAction()) {
            return;
        }

        this.startNamedAction(this.actionName);
    }

    getSecretAction(frame) {
        if(this.bodyKey !== "penguin") {
            return null;
        }

        const secret = getSecretFrame(frameHacks, this.items, frame);
        if(secret === frame || !hasActionArt(secret)) {
            return null;
        }

        return secret;
    }

    playAnimation(key) {
        const pose = key.startsWith(SIT_PREFIX) ? key.slice(SIT_PREFIX.length) : null;
        if(isPose(pose)) {
            this.sitDown(pose);
            return;
        }

        if(isAction(key)) {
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
        const idx = Math.floor(this.getAngle(x, y) / 90) % THROW_FRAMES.length;
        this.startAction(THROW_FRAMES[idx]);
        this.snowballManager.throwSnowball(x, y);
    }

    isThrowing() {
        return THROW_FRAMES.includes(this.actionFrame);
    }

    onActionComplete() {
        this.setPose("down");
    }

    loadSpecialBody(scene) {
        const key = SPECIAL_BODIES[this.username.toLowerCase()]?.key;
        if(key == null) {
            return;
        }

        loadClothingTexture(scene, key, `assets/penguin/${key}/${key}.json`, `assets/penguin/${key}`, () => {
            if(this.body == null || this.body.scene == null) {
                return;
            }

            this.bodyKey = key;
            this.body.clearTint();
            this.overlay.visible = false;
            this.playFrame(this.actionFrame ?? POSE_FRAMES[this.pose]);
            this.syncClothing();
        });
    }

    hasSpecialBody() {
        return SPECIAL_BODIES[this.username.toLowerCase()] != null;
    }

    getThrowReleaseFrame() {
        if(this.bodyKey === "penguin") {
            return THROW_RELEASE_FRAME;
        }

        return SPECIAL_BODIES[this.username.toLowerCase()].throwFrame;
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

    createClothing(scene) {
        this.clothing = {};
        for(const slot of WORLD_SLOTS) {
            const sprite = scene.add.sprite(0, 0, "penguin", "penguin/body/0");
            sprite.visible = false;
            sprite.slot = slot;
            this.penguinContainer.add(sprite);
            this.clothing[slot] = sprite;
            this.applyItem(slot);
        }

        this.body.on("animationstart", this.restartClothing, this);
        this.body.on("animationrestart", this.restartClothing, this);
        this.body.on("animationupdate", this.syncClothing, this);
        this.freeClock = createFreeItemClock(scene, this);
    }

    getItems() {
        return this.items;
    }

    setItems(items) {
        this.items = { ...getEmptyItems(), ...items };
    }

    setItem(slot, itemId) {
        if(slot === "color") {
            this.setColor(itemId);
            return;
        }

        this.items[slot] = itemId;
        if(this.penguinContainer == null || this.clothing[slot] == null) {
            return;
        }

        this.applyItem(slot);
        this.refreshAction();
    }

    applyItem(slot) {
        const sprite = this.clothing[slot];
        const itemId = this.items[slot];
        sprite.visible = false;
        if(!itemId || this.hasSpecialBody()) {
            return;
        }

        loadSpriteItem(sprite.scene, itemId, () => {
            if(this.items[slot] !== itemId || sprite.scene == null) {
                return;
            }

            sprite.setTexture(`clothing_${itemId}`);
            sprite.itemId = itemId;
            this.syncSlot(sprite);
        });
    }

    restartClothing() {
        // chained loops start mid-pose, keep the items counting
        if(getSubFrame(this.body.frame.name) === 1) {
            this.itemTick = { pose: null, count: 1 };
        }

        this.syncClothing();
    }

    syncClothing() {
        this.advanceItemTick();
        for(const slot of WORLD_SLOTS) {
            this.syncSlot(this.clothing[slot]);
        }
    }

    syncSlot(sprite) {
        if(sprite == null || sprite.itemId == null || this.items[sprite.slot] !== sprite.itemId) {
            return;
        }


        const frame = getItemFrameFor(this, sprite);
        sprite.visible = frame != null;
        if(frame != null) {
            sprite.setFrame(frame);
        }
    }

    advanceItemTick() {
        this.itemTick = advanceTick(this.itemTick, this.body);
    }

    updateDepth() {
        const playerDepth = 901;
        this.penguinContainer.setDepth(Math.floor(this.getY() / 2) * 1000 + playerDepth);
    }

    isLocalPlayer() {
        return false;
    }

    getPenguinContainer() {
        return this.penguinContainer;
    }

    getUsername() {
        return this.username;
    }

    getColor() {
        return this.color;
    }

    setColor(color) {
        this.color = color;
        this.body?.setTint(getColorTint(color));
    }

    isMember() {
        return this.member;
    }

    setMember(member) {
        this.member = member;
    }

    getMembershipBadge() {
        return this.membershipBadge;
    }

    setMembershipBadge(badge) {
        this.membershipBadge = badge ?? 1;
    }

    getX() {
        return this.penguinContainer.x;
    }

    setX(x) {
        this.penguinContainer.x = x;
        this.labels.x = x;
        this.bubbleLayer.x = x;
    }

    getY() {
        return this.penguinContainer.y;
    }

    setY(y) {
        this.penguinContainer.y = y;
        this.labels.y = y;
        this.bubbleLayer.y = y;
        this.updateDepth();
    }
}

function isAction(name) {
    return Object.hasOwn(ACTIONS, name);
}

function isPose(pose) {
    return Object.hasOwn(POSE_FRAMES, pose);
}

export function getColorTint(color) {
    return PENGUIN_COLORS[color] ?? PENGUIN_COLORS[1];
}

function getFrameAnimation(scene, textureKey, layer, frame) {
    const key = `${textureKey}_${layer}_${frame}`;
    if(scene.anims.exists(key)) {
        return key;
    }

    const texture = scene.textures.get(textureKey);
    const frames = [];
    for(let sub = 1; texture.has(`${textureKey}/${layer}/${frame - 1};${sub}`); sub++) {
        frames.push({ key: textureKey, frame: `${textureKey}/${layer}/${frame - 1};${sub}` });
    }

    const action = getAction(frame);
    const loop = frames.slice((action?.loopFrom ?? 1) - 1);
    for(let i = 0; i < (action?.extraLoops ?? 0); i++) {
        frames.push(...loop);
    }

    scene.anims.create({ key: key, frames: frames, frameRate: 24, repeat: getFrameRepeat(frame) });

    return key;
}

function getFrameRepeat(frame) {
    if(THROW_FRAMES.includes(frame)) {
        return 0;
    }

    return getAction(frame)?.repeat ?? -1;
}

function getAction(frame) {
    return Object.values(ACTIONS).find((act) => act.frame == frame);
}
