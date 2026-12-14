import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import eventEmitter from "../../../../util/eventEmitter";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { RoomMouseMovemenet } from "../../../inputs/roomMouseMovement";
import { RoomKeyPressed } from "../../../inputs/roomKeyPressed";
import MovementManager from "../../../penguin/movementManager";
import { SCENE_INTERFACE } from "../../sceneNames";
import { onWalkingTrigger } from "../triggers/walkingTrigger";

export class RoomScene extends BaseScene {
    constructor(key) {
        super(key);
    }

    init(data) {
        super.init(data);
        this.sceneManager.setCurrentScene("TownScene");

        // Triggers
        this.triggers = [];
        this.hitTriggers = [];
        this.triggerSteps = {};
        this.triggerWalks = {};
        this.physicsSteps = 0;
        this.startUpdate = false;
    }

    preloadContent() {
        super.preloadContent();
    }

    createContent(scene) {
        this.client = ClientPenguin.getClient();
        super.createContent();
        eventEmitter.emitEvent("scene-spawn-player-event", scene);

        this.movementManager = new MovementManager();
        this.roomMouseMovementManager = new RoomMouseMovemenet(this, this.client);
        this.roomKeyPressedManager = new RoomKeyPressed(this, this.client);

        // Set triggers
        if(this.triggers != null && this.triggers.length > 0) {
            for(const trigger of this.triggers) {
                const triggerImage = trigger[0];
                const callback = trigger[1];
                if(triggerImage.body == null) {
                    this.hitTriggers.push(trigger);
                    continue;
                }

                this.physics.add.overlap(this.client.body, triggerImage, () => this.runTrigger(callback));
            }
        }

        this.physics.world.on("worldstep", () => {
            this.physicsSteps += 1;
            if(this.collisionMap != null) {
                onWalkingTrigger(this);
            }

            this.checkHitTriggers();
        });

        // Load interface
        this.sceneManager.launch(SCENE_INTERFACE);
        if(this.sceneManager.isActive(SCENE_INTERFACE)) {
            this.sceneManager.sendToTop(SCENE_INTERFACE);
        }

        // add a shutdown event for stopping all music once this is called
        this.events.once("shutdown", this.audioManager.stopAllMusic, this.audioManager);
        this.events.once("shutdown", () => {
            this.assetManager.unloadRoomAssets(this);
        });
        this.startUpdate = true;
    }

    update() {
        if(!this.startUpdate) {
            return;
        }

        this.movementManager.update(this.game.loop.rawDelta);
    }

    checkHitTriggers() {
        const x = this.client.getX();
        const y = this.client.getY();
        for(const [trigger, callback] of this.hitTriggers) {
            if(this.hitTest(trigger, x, y)) {
                this.runTrigger(callback);
            }
        }
    }

    runTrigger(callback) {
        if(this.leftForGame || this.movementManager.isMoving(this.client)) {
            return;
        }

        callback();
    }

    hitTest(trigger, x, y) {
        const localX = Math.floor(x - trigger.x + trigger.width * trigger.originX);
        const localY = Math.floor(y - trigger.y + trigger.height * trigger.originY);
        if(localX < 0 || localY < 0 || localX >= trigger.width || localY >= trigger.height) {
            return false;
        }

        return this.textures.getPixelAlpha(localX, localY, trigger.texture.key, trigger.frame.name) > 0;
    }

    createCollisionMap(scene, x, y, atlasKey, frameKey) {
        const texture = scene.textures.get(atlasKey);
        const frame = texture.get(frameKey);
        const width = frame.width;
        const height = frame.height;

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(texture.source[0].image, frame.x, frame.y, width, height, 0, 0, width, height);

        const pixels = ctx.getImageData(0, 0, width, height).data;
        const blocked = new Uint8Array(width * height);
        for(let i = 0; i < blocked.length; i++) {
            blocked[i] = pixels[i * 4 + 3] > 10 ? 1 : 0;
        }

        const left = x - width / 2;
        const top = y - height / 2;

        return {
            isWalkable(worldX, worldY) {
                const mapX = Math.floor(worldX - left);
                const mapY = Math.floor(worldY - top);
                if(mapX < 0 || mapY < 0 || mapX >= width || mapY >= height) {
                    return true;
                }

                return blocked[mapY * width + mapX] === 0;
            }
        };
    }
}
