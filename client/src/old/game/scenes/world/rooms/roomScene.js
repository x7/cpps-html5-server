import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import MovementManager from '../../../penguin/movementManager.js';
import { RoomMouseMovement } from '../../../inputs/roomMouseMovement.js';
import { SCENE_INTERFACE } from '../../sceneNames.js';

export const FOREGROUND_DEPTH = 900000;

export class RoomScene extends BaseScene {
    constructor(key, roomName) {
        super(key);
        this.roomName = roomName;
    }

    init(data) {
        super.init(data);
        this.spawnX = data.x;
        this.spawnY = data.y;
        this.triggers = [];
        this.startUpdate = false;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "penguin",
            paths: ["assets/penguin/penguin.json"]
        });
    }

    createContent(spawnX, spawnY) {
        this.client = ClientPenguin.getClient();
        this.client.createPenguin(this, this.spawnX ?? spawnX, this.spawnY ?? spawnY);

        this.movementManager = new MovementManager(this);
        this.roomMouseMovement = new RoomMouseMovement(this, this.client);

        this.sceneManager.launch(SCENE_INTERFACE);
        this.startUpdate = true;
    }

    update() {
        if(!this.startUpdate) {
            return;
        }

        this.movementManager.update(this.game.loop.delta);
    }

    checkTriggers() {
        const x = this.client.getX();
        const y = this.client.getY();
        for(const [trigger, callback] of this.triggers) {
            if(this.hitTest(trigger, x, y)) {
                callback();
                return;
            }
        }
    }

    hitTest(trigger, x, y) {
        const point = trigger.getWorldTransformMatrix().applyInverse(x, y);
        const localX = Math.floor(point.x + trigger.displayOriginX);
        const localY = Math.floor(point.y + trigger.displayOriginY);
        if(localX < 0 || localY < 0 || localX >= trigger.width || localY >= trigger.height) {
            return false;
        }

        return this.textures.getPixelAlpha(localX, localY, trigger.texture.key, trigger.frame.name) > 0;
    }

    playMusic(key) {
        this.playSound(key, true);
    }

    playSound(key, loop = false) {
        const sound = this.sound.add(key, { loop });
        sound.play();

        this.events.once("shutdown", () => {
            sound.destroy();
        });
    }

    createCollisionMap(scene, x, y, key) {
        const texture = scene.textures.get(key).getSourceImage();
        const left = x - texture.width / 2;
        const top = y - texture.height / 2;

        return {
            isWalkable(worldX, worldY) {
                const alpha = scene.textures.getPixelAlpha(Math.floor(worldX - left), Math.floor(worldY - top), key);

                return alpha == null || alpha == 0;
            }
        };
    }
}
