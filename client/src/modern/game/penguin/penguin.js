import { getAnimation } from "../../../shared/animations/animations";
import { animationExist } from "../../../shared/animations/animations";
import * as animationKeys from "../../animations/animationKeys";
import { getGameManager, getSceneManager } from "../../main";
import { getManager } from "../../network/network";
import { CLIENT_PLAY_ANIMATION, CLIENT_STOP_ANIMATION, SERVER_VERIFY_PACKET } from "../../network/topics";
import { PACKET_PLAY_ANIMATION, PACKET_PLAYER_CHAT, PACKET_PLAYER_MOVEMENT, PACKET_STOP_ANIMATION } from "../../network/packetTypes";
import { StompConfig } from "@stomp/stompjs";
import snowBallManager from "./snowBallManager";
import { addChatLogMessage } from "../scenes/interfaces/interfaceHelper";
import { SCENE_INTERFACE_CHAT_LOG } from "../scenes/sceneNames";
import { showPlayerCard } from "../scenes/interfaces/playercard/playerCardHelper";
import { WORLD_SLOTS, getColorTint, getEmptyItems, loadSpriteItem, loadClothingTexture } from "./penguinClothing";
import { WalkingPuffle } from "../puffles/walkingPuffle";
import { getDisplayName } from "../../../shared/game/penguin/displayNames.js";
import { getSpecialAnimation, getSpecialBody } from "./specialBodies";
import { advanceTick, createFreeItemClock, getItemFrameFor } from "../../../shared/game/penguin/frameHelper";
import { loadSecretAction, playSecretAction } from "../../../shared/game/penguin/penguinActions";
import { getSecretFrame } from "../../../shared/game/penguin/frameHacks";
import { setPenguinInteractive } from "../../../shared/game/penguin/penguinHitArea";
import frameHacks from "../gamedata/penguin/frameHacks.json";


const PLAYER_DEPTH = 901;
const LABEL_DEPTH = 1000000;
const BUBBLE_DEPTH = LABEL_DEPTH + 1;
const WAVE_FRAME = 25;
const ACTION_FRAMES = {
    [animationKeys.PENGUIN_DANCE_WAVE]: WAVE_FRAME,
    [animationKeys.PENGUIN_DANCE_DEFAULT]: 26
};

/*
    this is the defult penguin class
*/
export class Penguin {
    constructor(username, connection = null) {
        this.sceneManager = getSceneManager();
        this.scene = this.sceneManager.getCurrentScene();
        this.id = 1;
        this.username = username;
        this.connection = connection;
        this.x = 500;
        this.y = 500;
        this.penguinContainer = null;
        this.body = null;
        this.pose = null;
        this.itemTick = { pose: null, count: 1 };
        this.overlay = null;
        this.chat = null;
        this.currentAnimation = null;
        this.currentChat = null;
        this.destroyChatInterval = null;
        this.color = 1;
        this.items = getEmptyItems();
        this.clothing = {};
        this.member = true;
        this.membershipBadge = 1;
        this.puffle = null;
        this.walkingPuffle = new WalkingPuffle(this);

        // chat bubble config
        this.chatBubbleX = 0;
        this.chatBubblePointerY = -96;
        this.chatBubbleTextWidth = 242;
        this.chatBubbleFontSize = 23;
        this.chatBubbleLineHeight = 27.6;
        this.chatBubbleFont = "cpBurbankSmall";
    }

    createPenguin(scene, x, y) {
        if(this.penguinContainer) {
            this.penguinContainer.destroy();
            this.labels.destroy();
            this.bubbles.destroy();
        }

        this.penguinContainer = scene.add.container(x, y);
        this.labels = scene.add.container(x, y);
        this.labels.setDepth(LABEL_DEPTH);
        this.bubbles = scene.add.container(x, y);
        this.bubbles.setDepth(BUBBLE_DEPTH);
        this.updateDepth();
        this.body = scene.physics.add.sprite(0, 0, "penguin", "penguin/body/0");
        this.overlay = scene.physics.add.sprite(0, 0, "penguin", "penguin/overlay/0");
        this.body.body.moves = false;
        this.overlay.body.moves = false;

        this.body.name = "penguin_body";
        this.overlay.name = "penguin_overlay";

        // Making the hitbox smaller
        this.body.setSize(95, 85, true);
        this.body.setOffset(58, 43);
        this.overlay.setSize(95, 85, true);
        this.overlay.setOffset(58, 43);

        // Collision checks
        this.body.setCollideWorldBounds(true);
        this.overlay.setCollideWorldBounds(true);

        this.body.setTint(getColorTint(this.color));
        setPenguinInteractive(this.body);
        this.body.on("pointerup", () => {
            showPlayerCard(this.username, this.isLocalPlayer());
        });

        this.body.setScale(0.87);
        this.overlay.setScale(0.87);
        
        if(this.isLocalPlayer()) {
            const ring = scene.add.graphics();
            ring.lineStyle(4, 0x3399ff, 1);
            ring.strokeEllipse(0, 0, 64, 44);
            this.penguinContainer.add(ring);
        }

        this.penguinContainer.add(this.body);
        this.penguinContainer.add(this.overlay);
        this.createClothing(scene);
        this.loadSpecialBody(scene);

        this.newspaper = scene.add.image(0.2, -13.8, "penguin-newspaper");
        this.newspaper.setScale(0.87);
        this.newspaper.setVisible(false);
        this.penguinContainer.add(this.newspaper);
        this.walkingPuffle.setPuffle(this.puffle);

        this.playersUsername = this.scene.add.text(0, 20, getDisplayName(this.username), { fontFamily: "cpBurbankSmall", fontSize: "24px", color: "#000000" });
        this.playersUsername.setOrigin(0.5, 0);
        this.labels.add(this.playersUsername);

        if(this.isLocalPlayer()) {
            this.playersUsername.setColor("#eeeeee");
            this.playersUsername.setStroke("#333333", 6);
        }

        this.snowBallManager = new snowBallManager(scene, this);
    }

    setVisible(visible) {
        if(this.penguinContainer == null) {
            return;
        }

        this.penguinContainer.visible = visible;
        this.labels.visible = visible;
        this.bubbles.visible = visible;
        this.body.input.enabled = visible;
    }

    isLocalPlayer() {
        return false;
    }

    createClothing(scene) {
        this.clothing = {};
        for(const slot of WORLD_SLOTS) {
            const sprite = scene.add.sprite(0, 0, "penguin", "penguin/body/0");
            sprite.setScale(0.87);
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

    loadSpecialBody(scene) {
        const special = getSpecialBody(this.username);
        if(special == null) {
            return;
        }

        loadSpriteItem(scene, special.item, () => {
            if(this.body == null || this.body.scene == null) {
                return;
            }

            this.specialItem = special.item;
            this.body.clearTint();
            this.overlay.visible = false;
            this.body.play(this.getBodyAnimation(this.body.anims.currentAnim?.key ?? "penguin_idle_look_down_body"));
        });
    }

    getBodyAnimation(key) {
        if(this.specialItem == null) {
            return key;
        }

        return getSpecialAnimation(this.body.scene, this.specialItem, key);
    }

    getThrowReleaseFrame() {
        return getSpecialBody(this.username)?.throwFrame ?? 20;
    }

    getBubbleY() {
        return getSpecialBody(this.username)?.bubbleY ?? 0;
    }

    setMember(member) {
        this.member = member ?? true;
    }

    isMember() {
        return this.member;
    }

    setMembershipBadge(badge) {
        this.membershipBadge = badge ?? 1;
    }

    getMembershipBadge() {
        return this.membershipBadge;
    }

    setOutfit(color, items) {
        this.color = color ?? 1;
        this.items = { ...getEmptyItems(), ...items };
    }

    getColor() {
        return this.color;
    }

    setColor(color) {
        this.color = color;
        this.body?.setTint(getColorTint(color));
    }

    getItems() {
        return this.items;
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

    refreshAction() {
        const animationKey = this.getCurrentAnimation();
        if(ACTION_FRAMES[animationKey] == null) {
            return;
        }

        const animation = getAnimation(animationKey);
        this.body.play(this.getBodyAnimation(animation[0]));
        this.overlay.play(animation[1]);
        this.watchAnimationComplete(animation[0]);
        this.playSecretFrame(animationKey);
    }

    applyItem(slot) {
        const sprite = this.clothing[slot];
        const itemId = this.items[slot];
        sprite.visible = false;
        if(!itemId || getSpecialBody(this.username) != null) {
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
        this.walkingPuffle.restartTick();
        this.syncClothing();
    }

    syncClothing() {
        this.itemTick = advanceTick(this.itemTick, this.body);
        for(const slot of WORLD_SLOTS) {
            this.syncSlot(this.clothing[slot]);
        }

        this.walkingPuffle.sync();
    }

    getPuffle() {
        return this.puffle;
    }

    setPuffle(puffle) {
        this.puffle = puffle;
        this.walkingPuffle.setPuffle(puffle);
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

    deletePenguin() {
        if(!this.penguinContainer) {
            return;
        }

        console.log(`deleted ${this.username}`)
        this.walkingPuffle.destroy();
        this.freeClock?.remove();
        this.penguinContainer.destroy();
        this.labels.destroy();
        this.bubbles.destroy();
        this.penguinContainer = null;
    }

    throwSnowball(x, y) {
        this.snowBallManager.throwSnowball(x, y);
    }

    getPenguinContainer() {
        return this.penguinContainer;
    }

    sendChat(text, onPart = null) {
        clearTimeout(this.destroyChatInterval);
        this.chatParts = text.split("|");
        this.onChatPart = onPart;
        this.showChatPart(0);
    }

    showChatPart(idx) {
        this.onChatPart?.(this.chatParts[idx]);
        addChatLogMessage(getSceneManager().get(SCENE_INTERFACE_CHAT_LOG), getDisplayName(this.username), this.chatParts[idx]);
        this.showChatBubble(this.chatParts[idx]);

        if(idx < this.chatParts.length - 1) {
            clearTimeout(this.destroyChatInterval);
            this.destroyChatInterval = setTimeout(() => {
                this.showChatPart(idx + 1);
            }, 5000);
            return;
        }

        this.destroyChat(5000);
    }

    showBannedChat(text) {
        clearTimeout(this.destroyChatInterval);
        this.showChatBubble(text.split("|").join(" "), "_banned");
        this.destroyChat(5000);
    }

    showChatBubble(text, bubbleType = "") {
        if(this.currentChat != null) {
            this.currentChat.destroy();
        }

        this.chat = this.scene.add.text(this.chatBubbleX, 0, text, {
            fontFamily: this.chatBubbleFont,
            fontSize: this.chatBubbleFontSize,
            color: "#000000",
            align: "center",
            wordWrap: { width: this.chatBubbleTextWidth, useAdvancedWrap: true }
        });
        this.chat.setOrigin(0.5, 0.5);

        const lines = this.chat.getWrappedText().length;
        const height = Math.round(this.chatBubbleLineHeight * lines + 16);
        this.chat.y = this.chatBubblePointerY - height / 2 + 9;
        this.createChatBubble(270, height, `interface_bottom_chat${bubbleType}.png`, 116, `interface_top_chat${bubbleType}.png`);

        this.currentChat = this.scene.add.container(0, this.getBubbleY(), [this.chatBubble, this.chat]);
        this.bubbles.add(this.currentChat);
    }

    sendChatEmoji(emoji) {
        const emojiData = this.sceneManager.getCurrentScene().cache.json.get("emoji-json");
        this.showEmoteFrame(emojiData[emoji].texture_key, emojiData[emoji].texture_frame);
        if(emojiData[emoji].sound != null) {
            this.scene.audioManager.play(emojiData[emoji].sound);
        }
    }

    showEmoteFrame(textureKey, frame) {
        if(this.currentChat != null) {
            this.currentChat.destroy();
        }

        this.createChatBubble(128, 68, "interface_bottom_chat_emote.png", 56, "interface_top_chat.png");
        this.emoji = this.scene.add.sprite(this.chatBubbleX, this.chatBubblePointerY - 23.6, textureKey, frame);

        this.currentChat = this.scene.add.container(0, this.getBubbleY(), [this.chatBubble, this.emoji]);
        this.bubbles.add(this.currentChat);

        this.destroyChat(5000);
    }

    createChatBubble(width, height, pointerFrame, pointerRight, boxFrame) {
        const pointerHeight = 40;
        const box = this.scene.add.nineslice(0, 0, "interface", boxFrame, width, height, 33, 48, 18, 2);
        box.setOrigin(0, 0);

        const pointer = this.scene.add.nineslice(0, height, "interface", pointerFrame, width, pointerHeight, 21, pointerRight, 0, 0);
        pointer.setOrigin(0, 0);

        this.chatBubble = this.scene.add.renderTexture(this.chatBubbleX, this.chatBubblePointerY + pointerHeight, width, height + pointerHeight);
        this.chatBubble.setOrigin(0.5, 1);
        this.chatBubble.draw([box, pointer]);
        this.chatBubble.render();

        box.destroy();
        pointer.destroy();
    }

    destroyChat(time) {
        if(typeof time != "number") {
            console.log("Invalid number provided setting default to 5 seconds (5000)");
            time = 5000; // set default
        }

        clearTimeout(this.destroyChatInterval);
        this.destroyChatInterval = setTimeout(() => {
            this.currentChat.destroy()
        }, time);
    }
 
    getId() {
        return this.id;
    }

    getUsername() {
        return this.username;
    }

    getConnection() {
        return this.connection;
    } 

    getX() {
        return this.penguinContainer.x;
    }

    setX(x) {
        this.penguinContainer.x = x;
        this.labels.x = x;
        this.bubbles.x = x;
    }

    getY() {
        return this.penguinContainer.y;
    }

    setY(y) {
        this.penguinContainer.y = y;
        this.labels.y = y;
        this.bubbles.y = y;
        this.updateDepth();
    }

    updateDepth() {
        this.penguinContainer.setDepth(Math.floor(this.getY() / 2) * 1000 + PLAYER_DEPTH);
    }

    setPose(pose, sitting, ignoreChecks = false) {     
        if(this.getCurrentAnimation() != null && !this.getCurrentAnimation().startsWith("penguin_idle_look_") && !ignoreChecks) {
            return;
        }  

        const penguinState = sitting ? "sitting" : "idle";
        pose = pose.toLowerCase();
        this.pose = pose.toLowerCase();

        const networkManager = getManager();
        let animationKey = null;
        let bodyKey = null;
        let overlayKey = null;

        switch(pose) {
            case "left": {
                animationKey = sitting ? animationKeys.PENGUIN_SITTING_LOOK_LEFT : animationKeys.PENGUIN_IDLE_LOOK_LEFT;
                const animation = getAnimation(animationKey);
                bodyKey = animation[0];
                overlayKey = animation[1];

                this.playAnimation(animationKey, animation[0], animation[1], penguinState);
                this.setCurrentPose(pose);

                break;
            }

            case "right": {
                animationKey = sitting ? animationKeys.PENGUIN_SITTING_LOOK_RIGHT : animationKeys.PENGUIN_IDLE_LOOK_RIGHT;
                const animation = getAnimation(animationKey);
                bodyKey = animation[0];
                overlayKey = animation[1];

                this.playAnimation(animationKey, animation[0], animation[1], penguinState);
                this.setCurrentPose(pose);

                break;
            }

            case "down": {
                animationKey = sitting ? animationKeys.PENGUIN_SITTING_LOOK_DOWN : animationKeys.PENGUIN_IDLE_LOOK_DOWN;
                const animation = getAnimation(animationKey);
                bodyKey = animation[0];
                overlayKey = animation[1];

                this.playAnimation(animationKey, animation[0], animation[1], penguinState);
                this.setCurrentPose(pose);

                break;
            }

            case "up": {
                animationKey = sitting ? animationKeys.PENGUIN_SITTING_LOOK_UP : animationKeys.PENGUIN_IDLE_LOOK_UP;
                const animation = getAnimation(animationKey);
                bodyKey = animation[0];
                overlayKey = animation[1];

                this.playAnimation(animationKey, animation[0], animation[1], penguinState);
                this.setCurrentPose(pose);

                break;
            }

            case "bottom_right": {
                animationKey = sitting ? animationKeys.PENGUIN_SITTING_LOOK_BOTTOM_RIGHT : animationKeys.PENGUIN_IDLE_LOOK_BOTTOM_RIGHT;
                const animation = getAnimation(animationKey);
                bodyKey = animation[0];
                overlayKey = animation[1];

                this.playAnimation(animationKey, animation[0], animation[1], penguinState);
                this.setCurrentPose(pose);

                break;
            }

            case "bottom_left": {
                animationKey = sitting ? animationKeys.PENGUIN_SITTING_LOOK_BOTTOM_LEFT : animationKeys.PENGUIN_IDLE_LOOK_BOTTOM_LEFT;
                const animation = getAnimation(animationKey);
                bodyKey = animation[0];
                overlayKey = animation[1];

                this.playAnimation(animationKey, animation[0], animation[1], penguinState);
                this.setCurrentPose(pose);

                break;
            }

            case "top_right": {
                animationKey = sitting ? animationKeys.PENGUIN_SITTING_LOOK_TOP_RIGHT : animationKeys.PENGUIN_IDLE_LOOK_TOP_RIGHT;
                const animation = getAnimation(animationKey);
                bodyKey = animation[0];
                overlayKey = animation[1];

                this.playAnimation(animationKey, animation[0], animation[1], penguinState);
                this.setCurrentPose(pose);

                break;
            }

            case "top_left": {
                animationKey = sitting ? animationKeys.PENGUIN_SITTING_LOOK_TOP_LEFT : animationKeys.PENGUIN_IDLE_LOOK_TOP_LEFT;
                const animation = getAnimation(animationKey);
                bodyKey = animation[0];
                overlayKey = animation[1];

                this.playAnimation(animationKey, animation[0], animation[1], penguinState);
                this.setCurrentPose(pose);

                break;
            }
        }
    }

    playAnimation(phaserAnimationKey, bodyAnimationKey, overlayAnimationKey, penguinState) {
        if(!animationExist(this.scene, bodyAnimationKey)) {
            console.log("Cannot play animation " + bodyAnimationKey + " it does not exist");
            return;
        }

        if(!animationExist(this.scene, overlayAnimationKey)) {
            console.log("Cannot play animation " + overlayAnimationKey + " it does not exist");
            return;
        }

        if(this.connection != null) {
            console.log(`sending packet for ${this.username}`)
            const networkManger = getManager();
            networkManger.send(SERVER_VERIFY_PACKET, { "packet_type": PACKET_PLAY_ANIMATION, "animationKey": phaserAnimationKey, "body": bodyAnimationKey, "overlay": overlayAnimationKey });
        }

        this.body.play(this.getBodyAnimation(bodyAnimationKey));
        this.overlay.play(overlayAnimationKey);
        this.setCurrentAnimation(phaserAnimationKey);
        this.setReading(phaserAnimationKey === animationKeys.PENGUIN_READING);

        this.watchAnimationComplete(bodyAnimationKey);
        this.playSecretFrame(phaserAnimationKey);
    }

    watchAnimationComplete(bodyAnimationKey) {
        this.body.off("animationcomplete", this.onAnimationComplete, this);

        const repeatDance = this.scene.anims.anims.entries[bodyAnimationKey]?.repeat;
        if(repeatDance == 0) {
            this.body.once("animationcomplete", this.onAnimationComplete, this);
        }
    }

    playSecretFrame(animationKey) {
        const frame = ACTION_FRAMES[animationKey];
        if(frame == null || this.specialItem != null) {
            return;
        }

        const secret = getSecretFrame(frameHacks, this.items, frame);
        if(secret === frame) {
            return;
        }

        loadSecretAction(this.body.scene, secret, loadClothingTexture, (key, loopFrom) => {
            if(this.body?.scene == null || this.getCurrentAnimation() !== animationKey) {
                return;
            }

            if(loopFrom > 1) {
                this.body.off("animationcomplete", this.onAnimationComplete, this);
            }

            const repeat = frame === WAVE_FRAME ? 0 : -1;
            playSecretAction(this.body, this.overlay, key, secret, loopFrom, repeat);
        });
    }

    playEmote(animationKey) {
        const room = this.getPenguinContainer()?.scene;
        room?.movementManager?.stopForEmote(this);

        const animation = getAnimation(animationKey);
        this.playAnimation(animationKey, animation[0], animation[1]);
    }

    onAnimationComplete() {
        this.stopAnimation();
        this.setPose("down", false, true);
    }

    startReading() {
        const room = this.getPenguinContainer()?.scene;
        if(room == null || room.movementManager?.isMoving(this)) {
            return;
        }

        const animation = getAnimation(animationKeys.PENGUIN_IDLE_LOOK_DOWN);
        this.playAnimation(animationKeys.PENGUIN_READING, animation[0], animation[1]);
    }

    stopReading() {
        if(this.getCurrentAnimation() !== animationKeys.PENGUIN_READING) {
            return;
        }

        this.stopAnimation();
        getManager().send(SERVER_VERIFY_PACKET, { "packet_type": PACKET_STOP_ANIMATION });
    }

    setReading(reading) {
        if(this.newspaper == null) {
            return;
        }

        this.newspaper.setVisible(reading);
        this.penguinContainer.bringToTop(this.newspaper);
    }

    stopAnimation() {
        this.setReading(false);

        const currentAnimation = this.getCurrentAnimation();
        if(currentAnimation == null) {
            return;
        }

        this.body.stop(currentAnimation);
        this.overlay.stop(currentAnimation);
        this.setCurrentAnimation(null);
        // this.state = "idle";
    }

    setCurrentPose(pose) {

    }

    getCurrentAnimation() {
        return this.animation;
    }
    
    setCurrentAnimation(animation) {
        this.animation = animation;
    }
}
