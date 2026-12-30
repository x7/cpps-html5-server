import { advanceTick, getLoopFrame } from "../../../shared/game/penguin/frameHelper";
import { loadClothingTexture } from "../../../shared/game/penguin/clothingHelper.js";
import { getPuffleColour, getPuffleTexture, loadPuffleJson, loadPuffleSprite } from "./puffleHelper";
import { PuffleHat } from "./puffleHat";
import { PuffleShine } from "./puffleShine.js";
import { showPuffleRadialMenu } from "../scenes/interfaces/puffle/radialMenuHelper";

const MEAL_FOLDER = "eat";
const HOTEL_FOLDER = "hotelcare";
const FX = "pufflefx";
const STILL_EMOTES = {
    digFail: () => Math.round(Math.random() * 2) + 2
};

export class WalkingPuffle {
    constructor(penguin) {
        this.penguin = penguin;
        this.puffle = null;
        this.holder = null;
        this.ground = null;
        this.sprite = null;
        this.hat = null;
        this.glow = [];
        this.shine = null;
        this.clip = null;
        this.emote = null;
        this.tick = { pose: null, count: 1 };
        this.hidden = false;
        this.busyUntil = 0;
        this.stationPose = null;
        this.stationTick = 1;
        this.stationTimer = null;
        this.registration = 520;
        this.clipX = 600;
        this.clipY = 640;
        this.frameTime = 1000 / 24;
        this.emoteX = 78;
        this.emoteY = -28;
        this.fxX = 63;
        this.fxY = 191;
        this.coinsFrom = 14;
        this.coinsEnd = 45;
        this.coinsTextX = 5;
        this.coinsTextY = -167;
        this.ringX = 62;
        this.ringY = 4;
        this.ringWidth = 48;
        this.ringHeight = 32;
        this.ringColor = 0x3399ff;
        this.ringThickness = 4;
        this.shadowWidth = 40;
        this.shadowHeight = 22;
        this.shadowColor = 0xababab;
        this.shadowAlpha = 0.2;
    }

    setPuffle(puffle) {
        this.destroy();
        this.puffle = puffle;
        const container = this.penguin.getPenguinContainer();
        if(puffle == null || container == null) {
            return;
        }

        const scene = container.scene;
        const colour = getPuffleColour(puffle);
        loadPuffleSprite(scene, "walk", colour, () => {
            if(this.puffle !== puffle || this.penguin.getPenguinContainer() !== container) {
                return;
            }

            this.createSprite(scene, container, colour);
        });
    }

    createSprite(scene, container, colour) {
        this.colour = colour;
        this.holder = scene.add.container(0, 0);
        this.holder.setScale(this.penguin.body.scaleX);
        container.addAt(this.holder, 0);

        if(this.penguin.isLocalPlayer()) {
            this.ground = scene.add.graphics();
            this.ground.lineStyle(this.ringThickness, this.ringColor, 1);
            this.ground.strokeEllipse(this.ringX, this.ringY, this.ringWidth, this.ringHeight);
            this.ground.fillStyle(0x000000, this.shadowAlpha);
            this.ground.lineStyle(2, this.shadowColor, this.shadowAlpha);
            this.ground.fillEllipse(this.ringX, this.ringY, this.shadowWidth, this.shadowHeight);
            this.ground.strokeEllipse(this.ringX, this.ringY, this.shadowWidth, this.shadowHeight);
            this.holder.add(this.ground);
        }

        this.sprite = scene.add.sprite(0, 0, getPuffleTexture("walk", colour), `${colour}/0;1`);
        this.sprite.setDisplayOrigin(this.registration, this.registration);
        this.holder.add(this.sprite);
        if(colour === "gold") {
            this.shine = new PuffleShine(scene, this.sprite, this.frameTime);
            this.holder.add(this.shine.image);
        }

        if(this.penguin.isLocalPlayer()) {
            this.sprite.setInteractive({ pixelPerfect: true, useHandCursor: true });
            this.sprite.on("pointerup", () => showPuffleRadialMenu(this.puffle, this.sprite));
        }

        if(this.puffle.hat > 0) {
            this.putOnHat(scene);
        }

        this.showGlow();

        if(this.isBusy()) {
            scene.time.delayedCall(this.busyUntil - Date.now(), () => this.sync());
        }

        this.sync();
    }

    putOnHat(scene) {
        this.hat = new PuffleHat(scene, this.puffle.hat, "walk", () => this.sync());
        this.holder.addAt(this.hat.back, this.holder.getIndex(this.sprite));
        this.holder.add(this.hat.front);
    }

    // gold O'berry glow
    showGlow() {
        if(this.sprite == null || !this.puffle.golden || this.glow.length > 0) {
            return;
        }

        const { scene } = this.holder;
        const back = scene.add.image(0, 0, "__DEFAULT");
        const front = scene.add.image(0, 0, "__DEFAULT");
        this.glow = [back, front];
        this.holder.addAt(back, this.holder.getIndex(this.hat?.back ?? this.sprite));
        this.holder.add(front);
        this.syncGlow();
        loadPuffleSprite(scene, "fx", FX, () => {
            if(!back.active) {
                return;
            }

            back.setTexture(getPuffleTexture("fx", FX), `${FX}/goldBack/1`);
            front.setTexture(getPuffleTexture("fx", FX), `${FX}/goldFront/1`);
            for(const image of this.glow) {
                image.setDisplayOrigin(this.fxX, this.fxY);
            }

            this.syncGlow();
        });
    }

    syncGlow() {
        for(const image of this.glow) {
            image.visible = this.sprite.visible && image.texture.key !== "__DEFAULT";
        }
    }

    setHidden(hidden) {
        this.hidden = hidden;
        this.sync();
    }

    isShown() {
        return this.sprite != null && !this.hidden;
    }

    isBusy() {
        return Date.now() < this.busyUntil;
    }

    restartTick() {
        this.tick = { pose: null, count: 1 };
    }

    setStationPose(pose) {
        this.stationTimer?.remove();
        this.stationTimer = null;
        this.stationPose = pose;
        this.stationTick = 1;
        if(pose != null && this.holder != null) {
            this.stationTimer = this.holder.scene.time.addEvent({ delay: this.frameTime, loop: true, callback: () => this.stepStationPose() });
        }

        this.sync();
    }

    stepStationPose() {
        this.stationTick += 1;
        this.sync();
    }

    getPoseFrame(body) {
        if(this.stationPose != null) {
            return getLoopFrame(this.sprite.texture, `${this.colour}/`, `/${this.stationPose}`, this.stationTick);
        }

        return getLoopFrame(this.sprite.texture, `${this.colour}/`, body.frame.name, this.tick.count);
    }

    sync() {
        if(!this.sprite?.active) {
            return;
        }

        const body = this.penguin.body;
        this.tick = advanceTick(this.tick, body);
        const frame = this.getPoseFrame(body);
        const free = this.clip == null && !this.isBusy();
        this.holder.visible = !this.hidden;
        this.sprite.visible = frame != null && free;
        if(this.ground != null) {
            this.ground.visible = free;
        }

        if(frame != null) {
            this.sprite.setFrame(frame);
        }

        this.syncGlow();
        this.shine?.sync();

        if(!this.sprite.visible) {
            this.hat?.hide();
            return;
        }

        this.hat?.show(frame);
    }

    playTrick(trick, callback) {
        this.playClip("tricks", `${trick};`, null, null, callback);
    }

    playHotelClip(name, callback) {
        this.playClip(HOTEL_FOLDER, `${name};`, null, null, callback);
    }

    playMeal(waitFrames, callback) {
        this.playClip(MEAL_FOLDER, "eat;", null, null, callback, waitFrames);
    }

    playDig(dig, callback) {
        const scene = this.holder.scene;
        loadPuffleJson(scene, "puffle_dig_items", "assets/puffles/dig/items.json", (data) => {
            const dug = data[this.colour];
            const icon = this.createIcon(scene, dig.icon);
            let noticed = false;
            this.playClip("dig", `${dig.treasure};`, dug.length, (index, length, stage) => {
                placeIcon(icon, dug.items[index - 1]);
                if(icon != null) {
                    stage.add(icon);
                    stage.bringToTop(icon);
                }

                if(index !== length - this.coinsEnd) {
                    return;
                }

                if(dig.coins != null) {
                    this.showCoins(stage, dig.coins);
                }

                noticed = true;
                dig.onNearlyDone();
            }, () => {
                icon?.destroy();
                if(!noticed) {
                    dig.onNearlyDone();
                }

                callback();
            });
        });
    }

    createIcon(scene, icon) {
        if(icon == null) {
            return null;
        }

        const image = scene.add.image(0, 0, "__DEFAULT");
        image.visible = false;
        image.iconScale = icon.scale;
        image.offsetX = icon.offsetX;
        image.offsetY = icon.offsetY;
        loadClothingTexture(scene, icon.key, icon.url, icon.path, () => {
            if(image.active) {
                image.setTexture(icon.key, icon.frame);
                image.setOrigin(icon.origin);
            }
        });

        return image;
    }

    playClip(folder, prefix, clipLength, onFrame, callback, waitFrames = 0) {
        this.finishClip(this.clip);
        const scene = this.holder.scene;
        const puffle = this.puffle;
        loadPuffleSprite(scene, folder, this.colour, () => {
            if(this.puffle !== puffle || this.holder == null) {
                callback();
                return;
            }

            this.finishClip(this.clip);
            const texture = getPuffleTexture(folder, this.colour);
            const name = `${this.colour}/${prefix}`;
            const length = clipLength ?? getClipLength(scene.textures.get(texture), name);
            const container = this.penguin.getPenguinContainer();
            const stage = scene.add.container(container.x, container.y);
            stage.setScale(this.holder.scaleX);
            stage.setDepth(container.depth);

            const sprite = scene.add.sprite(0, 0, texture);
            sprite.setDisplayOrigin(this.clipX, this.clipY);
            stage.add(sprite);

            const clip = { stage, callback, done: false, endsAt: Date.now() + (waitFrames + length) * this.frameTime };
            stage.once("destroy", () => {
                // these don't follow you to the next room
                if(folder === MEAL_FOLDER || folder === HOTEL_FOLDER) {
                    clip.endsAt = 0;
                    this.busyUntil = 0;
                }

                completeClip(clip);
            });
            clip.timer = playFrames(sprite, name, length, this.frameTime, (index) => onFrame?.(index, length, stage), () => this.finishClip(clip), null, waitFrames);
            showClipFrame(sprite, `${name}1`);
            this.clip = clip;
            this.busyUntil = clip.endsAt;
            this.sync();
        });
    }

    finishClip(clip) {
        if(clip == null) {
            return;
        }

        if(this.clip === clip) {
            this.clip = null;
            this.busyUntil = 0;
        }

        clip.timer.remove();
        clip.stage.destroy();
        this.sync();
    }

    showEmote(key) {
        if(this.holder == null || this.isBusy()) {
            return;
        }

        this.emote?.destroy();
        const emote = this.playFx(this.holder, this.emoteX, this.emoteY, key, () => {
            if(this.emote === emote) {
                this.emote = null;
            }
        }, null, STILL_EMOTES[key]?.());
        this.emote = emote;
    }

    showCoins(stage, amount) {
        const scene = stage.scene;
        const effect = scene.add.container(stage.x, stage.y);
        effect.setScale(stage.scaleX);
        effect.setDepth(stage.depth + 1);

        const text = scene.add.text(this.coinsTextX, this.coinsTextY, String(amount), {
            fontFamily: "cpBurbankSmallBold",
            fontSize: "24px",
            color: "#67420e",
            stroke: "#ffffff",
            strokeThickness: 6,
            align: "center"
        });
        text.setOrigin(0.5, 0);
        text.visible = false;

        this.playFx(effect, 0, 0, "coins", () => effect.destroy(), (index) => {
            text.visible = index >= this.coinsFrom;
        });
        effect.add(text);
    }

    playFx(parent, x, y, key, callback, onFrame, still) {
        const scene = parent.scene;
        const sprite = scene.add.sprite(x, y, "__DEFAULT");
        sprite.visible = false;
        parent.add(sprite);
        loadPuffleSprite(scene, "fx", FX, () => {
            if(!sprite.active) {
                return;
            }

            const texture = scene.textures.get(getPuffleTexture("fx", FX));
            const name = `${FX}/${key}/`;
            const length = getClipLength(texture, name);
            sprite.setTexture(texture.key);
            sprite.setDisplayOrigin(this.fxX, this.fxY);
            playFrames(sprite, name, length, this.frameTime, onFrame, () => {
                sprite.destroy();
                callback();
            }, still);
        });

        return sprite;
    }

    destroy() {
        this.stationTimer?.remove();
        this.stationTimer = null;
        this.stationPose = null;
        this.clip = null;
        this.holder?.destroy();
        this.holder = null;
        this.ground = null;
        this.sprite = null;
        this.hat = null;
        this.glow = [];
        this.shine = null;
        this.emote = null;
        this.tick = { pose: null, count: 1 };
    }
}

function completeClip(clip) {
    if(clip.done) {
        return;
    }

    clip.done = true;
    setTimeout(clip.callback, Math.max(0, clip.endsAt - Date.now()));
}

function getClipLength(texture, name) {
    if(texture.clipLengths == null) {
        texture.clipLengths = {};
    }

    if(texture.clipLengths[name] != null) {
        return texture.clipLengths[name];
    }

    let length = 0;
    for(const frame of texture.getFrameNames()) {
        if(frame.startsWith(name)) {
            length = Math.max(length, Number(frame.slice(name.length)));
        }
    }

    texture.clipLengths[name] = length;

    return length;
}

function showClipFrame(sprite, frame) {
    sprite.visible = sprite.texture.has(frame);
    if(sprite.visible) {
        sprite.setFrame(frame);
    }
}

function placeIcon(icon, matrix) {
    if(icon == null) {
        return;
    }

    icon.visible = matrix != null && icon.texture.key !== "__DEFAULT";
    if(matrix == null) {
        return;
    }

    const [scaleX, skewY, skewX, scaleY, x, y] = matrix;
    icon.x = x + scaleX * icon.offsetX + skewX * icon.offsetY;
    icon.y = y + skewY * icon.offsetX + scaleY * icon.offsetY;
    icon.setScale(scaleX * icon.iconScale, scaleY * icon.iconScale);
}

function playFrames(sprite, name, length, delay, onFrame, callback, still, waitFrames = 0) {
    let index = -waitFrames;
    const timer = sprite.scene.time.addEvent({
        delay: delay,
        loop: true,
        callback: () => {
            index += 1;
            if(index > length || !sprite.active) {
                timer.remove();
                callback();
                return;
            }

            showClipFrame(sprite, `${name}${still ?? Math.max(index, 1)}`);
            onFrame?.(index);
        }
    });

    return timer;
}
