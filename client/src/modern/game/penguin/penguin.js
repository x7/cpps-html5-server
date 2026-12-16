import { animationExist, getAnimation } from "../../../shared/animations/animations";
import { BasePenguin } from "../../../shared/game/penguin/basePenguin.js";
import { WORLD_SLOTS, loadSpriteItem } from "../../../shared/game/penguin/clothingHelper.js";
import { getDisplayName } from "../../../shared/game/penguin/displayNames.js";
import { advanceTick } from "../../../shared/game/penguin/frameHelper";
import { loadSpecialMove, playSpecialMove } from "../../../shared/game/penguin/penguinActions";
import { setPenguinInteractive } from "../../../shared/game/penguin/penguinHitArea";
import { SnowballManager } from "../../../shared/game/penguin/snowballManager.js";
import { findSpecialMove } from "../../../shared/game/penguin/specialMoves.js";
import { PENGUIN_DANCE_DEFAULT, PENGUIN_DANCE_WAVE, PENGUIN_IDLE_LOOK_DOWN, PENGUIN_READING } from "../../animations/animationKeys";
import { PACKET_PLAY_ANIMATION, PACKET_STOP_ANIMATION } from "../../network/packetTypes";
import { sendGatewayPacket } from "../../network/packets/packetUtil";
import specialMoves from "../gamedata/penguin/specialMoves.json";
import { WalkingPuffle } from "../puffles/walkingPuffle";
import { showPlayerCard } from "../scenes/interfaces/playercard/playerCardHelper";
import { showBannedChat, showChat, showEmote } from "./penguinChat";
import { getColorTint } from "./penguinClothing";
import { getSpecialAnimation, getSpecialBody } from "./specialBodies";

const SCALE = 0.87;
const LABEL_DEPTH = 1000000;
const THROW_RELEASE_FRAME = 20;
const MOVES = {
    [PENGUIN_DANCE_WAVE]: { specialMoves: specialMoves.wave, repeat: 0 },
    [PENGUIN_DANCE_DEFAULT]: { specialMoves: specialMoves.dance, repeat: -1 }
};

const SNOWBALL_STYLE = {
    texture: "snowball",
    shadow: "engine/snowballShadow",
    ball: "engine/snowball0001",
    landed: "engine/snowball0002"
};

export class Penguin extends BasePenguin {
    constructor(username) {
        super(username);
        this.scene = null;
        this.pose = null;
        this.animation = null;
        this.newspaper = null;
        this.specialItem = null;
        this.chatBubble = null;
        this.chatTimer = null;
        this.puffle = null;
        this.walkingPuffle = new WalkingPuffle(this);
    }

    createPenguin(scene, x, y) {
        if(this.penguinContainer) {
            this.penguinContainer.destroy();
            this.labels.destroy();
            this.bubbles.destroy();
        }

        this.scene = scene;
        this.penguinContainer = scene.add.container(x, y);
        this.labels = scene.add.container(x, y);
        this.labels.setDepth(LABEL_DEPTH);
        this.bubbles = scene.add.container(x, y);
        this.bubbles.setDepth(LABEL_DEPTH + 1);
        this.updateDepth();

        if(this.isLocalPlayer()) {
            const ring = scene.add.graphics();
            ring.lineStyle(4, 0x3399ff, 1);
            ring.strokeEllipse(0, 0, 64, 44);
            this.penguinContainer.add(ring);
        }

        this.body = this.createBodySprite("body");
        this.body.setTint(getColorTint(this.color));
        this.overlay = this.createBodySprite("overlay");
        this.createClothing(scene, SCALE);
        this.loadSpecialBody();

        setPenguinInteractive(this.body);
        this.body.on("pointerup", () => {
            showPlayerCard(this.username, this.isLocalPlayer());
        });

        this.newspaper = scene.add.image(0.2, -13.8, "penguin-newspaper");
        this.newspaper.setScale(SCALE);
        this.newspaper.setVisible(false);
        this.penguinContainer.add(this.newspaper);
        this.walkingPuffle.setPuffle(this.puffle);
        this.createNickname();
        this.snowballManager = new SnowballManager(scene, this, SNOWBALL_STYLE);
    }

    createBodySprite(layer) {
        const sprite = this.scene.physics.add.sprite(0, 0, "penguin", `penguin/${layer}/0`);
        sprite.name = `penguin_${layer}`;
        sprite.body.moves = false;
        sprite.setSize(95, 85, true);
        sprite.setOffset(58, 43);
        sprite.setCollideWorldBounds(true);
        sprite.setScale(SCALE);
        this.penguinContainer.add(sprite);

        return sprite;
    }

    createNickname() {
        const nickname = this.scene.add.text(0, 20, getDisplayName(this.username), { fontFamily: "cpBurbankSmall", fontSize: "24px", color: "#000000" });
        nickname.setOrigin(0.5, 0);
        this.labels.add(nickname);

        if(this.isLocalPlayer()) {
            nickname.setColor("#eeeeee");
            nickname.setStroke("#333333", 6);
            this.createPendingName(nickname);
        }
    }

    createPendingName(nickname) {
        if(this.isUsernameVerified()) {
            return;
        }

        const pendingName = this.scene.add.text(0, nickname.y + nickname.height - 6, `(${this.username})`, nickname.style.toJSON());
        pendingName.setOrigin(0.5, 0);
        this.labels.add(pendingName);
    }

    deletePenguin() {
        if(!this.penguinContainer) {
            return;
        }

        this.walkingPuffle.destroy();
        this.freeClock?.remove();
        this.penguinContainer.destroy();
        this.labels.destroy();
        this.bubbles.destroy();
        this.penguinContainer = null;
    }

    hasSpecialBody() {
        return getSpecialBody(this.username) != null;
    }

    loadSpecialBody() {
        if(!this.hasSpecialBody()) {
            return;
        }

        const itemId = getSpecialBody(this.username).item;
        loadSpriteItem(this.scene, itemId, () => {
            if(this.body == null || this.body.scene == null) {
                return;
            }

            this.specialItem = itemId;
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
        return getSpecialBody(this.username)?.throwFrame ?? THROW_RELEASE_FRAME;
    }

    setOutfit(color, items) {
        this.color = color ?? 1;
        this.setItems(items);
    }

    setColor(color) {
        this.color = color;
        this.body?.setTint(getColorTint(color));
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

    throwSnowball(x, y) {
        this.snowballManager.throwSnowball(x, y);
    }

    sendChat(message, onPart = null) {
        showChat(this, message, onPart);
    }

    showBannedChat(message) {
        showBannedChat(this, message);
    }

    sendChatEmoji(emoji) {
        const emojiData = this.scene.cache.json.get("emoji-json")[emoji];
        this.showEmoteFrame(emojiData.texture_key, emojiData.texture_frame);
        if(emojiData.sound != null) {
            this.scene.audioManager.play(emojiData.sound);
        }
    }

    showEmoteFrame(textureKey, frame) {
        showEmote(this, textureKey, frame);
    }

    setPose(pose, sitting = false, ignoreChecks = false) {
        const isIdle = this.animation == null || this.animation.startsWith("penguin_idle_look_");
        if(!isIdle && !ignoreChecks) {
            return;
        }

        this.pose = pose.toLowerCase();
        const animationKey = `penguin_${sitting ? "sitting" : "idle"}_look_${this.pose}`;
        const animation = getAnimation(animationKey);
        if(animation != null) {
            this.playAnimation(animationKey, animation[0], animation[1]);
        }
    }

    playAnimation(animationKey, bodyKey, overlayKey) {
        if(!animationExist(this.scene, bodyKey) || !animationExist(this.scene, overlayKey)) {
            console.log(`Cannot play animation ${animationKey} it does not exist`);
            return;
        }

        if(this.isLocalPlayer()) {
            sendGatewayPacket(PACKET_PLAY_ANIMATION, { "animationKey": animationKey, "body": bodyKey, "overlay": overlayKey });
        }

        this.body.play(this.getBodyAnimation(bodyKey));
        this.overlay.play(overlayKey);
        this.animation = animationKey;
        this.setReading(animationKey === PENGUIN_READING);
        this.watchAnimationComplete(bodyKey);
        this.playSpecialMove(animationKey);
    }

    refreshAction() {
        if(MOVES[this.animation] == null) {
            return;
        }

        const [bodyKey, overlayKey] = getAnimation(this.animation);
        this.body.play(this.getBodyAnimation(bodyKey));
        this.overlay.play(overlayKey);
        this.watchAnimationComplete(bodyKey);
        this.playSpecialMove(this.animation);
    }

    watchAnimationComplete(bodyKey) {
        this.body.off("animationcomplete", this.onAnimationComplete, this);
        if(this.scene.anims.get(bodyKey).repeat === 0) {
            this.body.once("animationcomplete", this.onAnimationComplete, this);
        }
    }

    playSpecialMove(animationKey) {
        const basicMove = MOVES[animationKey];
        if(basicMove == null || this.specialItem != null) {
            return;
        }

        const specialMove = findSpecialMove(basicMove.specialMoves, this.items);
        if(specialMove == null) {
            return;
        }

        loadSpecialMove(this.body.scene, specialMove.frame, (move) => {
            if(this.body?.scene == null || this.animation !== animationKey) {
                return;
            }

            if(move.loopFrom > 1) {
                this.body.off("animationcomplete", this.onAnimationComplete, this);
            }

            playSpecialMove(this.body, this.overlay, move, basicMove.repeat);
        });
    }

    playEmote(animationKey) {
        this.penguinContainer?.scene.movementManager?.stopForEmote(this);

        const [bodyKey, overlayKey] = getAnimation(animationKey);
        this.playAnimation(animationKey, bodyKey, overlayKey);
    }

    onAnimationComplete() {
        this.stopAnimation();
        this.setPose("down", false, true);
    }

    startReading() {
        const room = this.penguinContainer?.scene;
        if(room == null || room.movementManager?.isMoving(this)) {
            return;
        }

        const [bodyKey, overlayKey] = getAnimation(PENGUIN_IDLE_LOOK_DOWN);
        this.playAnimation(PENGUIN_READING, bodyKey, overlayKey);
    }

    stopReading() {
        if(this.animation !== PENGUIN_READING) {
            return;
        }

        this.stopAnimation();
        sendGatewayPacket(PACKET_STOP_ANIMATION);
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
        if(this.animation == null) {
            return;
        }

        this.body.stop();
        this.overlay.stop();
        this.animation = null;
    }

    getCurrentAnimation() {
        return this.animation;
    }
}
