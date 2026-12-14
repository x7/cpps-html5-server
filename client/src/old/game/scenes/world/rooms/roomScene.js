import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { Penguin } from '../../../penguin/penguin.js';
import MovementManager from '../../../penguin/movementManager.js';
import { RoomMouseMovement } from '../../../inputs/roomMouseMovement.js';
import { RoomKeyPressed } from '../../../inputs/roomKeyPressed.js';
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
        this.music = null;
        this.editing = false;
        this.startUpdate = false;
        this.players = new Map();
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
        this.roomKeyPressed = new RoomKeyPressed(this, this.client);

        const waiting = this.waitingPlayers ?? [];
        this.waitingPlayers = null;
        for(const player of waiting) {
            this.addPlayer(player);
        }

        this.sceneManager.launch(SCENE_INTERFACE);
        this.startUpdate = true;
    }

    update() {
        if(!this.startUpdate) {
            return;
        }

        this.movementManager.update(this.game.loop.delta);
    }

    addPlayer(data) {
        if(this.waitingPlayers != null) {
            this.waitingPlayers.push(data);
            return;
        }

        this.removePlayer(data.username);

        const player = new Penguin(data.username);
        player.setColor(data.color);
        player.setMember(data.member);
        player.setMembershipBadge(data.membershipBadge);
        player.setItems(data.items);
        player.createPenguin(this, data.x, data.y);
        player.restoreState(data.pose, data.animation);
        player.setVisible(!this.editing);
        this.players.set(data.username, player);
    }

    setEditing(editing) {
        this.editing = editing;
        this.client.setVisible(!editing);
        for(const player of this.players.values()) {
            player.setVisible(!editing);
        }
    }

    removePlayer(username) {
        if(this.waitingPlayers != null) {
            this.waitingPlayers = this.waitingPlayers.filter((player) => player.username !== username);
            return;
        }

        const player = this.players.get(username);
        if(player == null) {
            return;
        }

        player.deletePenguin();
        this.players.delete(username);
    }

    getUsernames() {
        return [this.client.getUsername(), ...this.players.keys()];
    }

    getPlayer(username) {
        return this.players.get(username);
    }

    checkTriggers() {
        if(this.leftForGame) {
            return;
        }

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
        this.music = this.playSound(key, true);
        this.updateMusic();
    }

    updateMusic() {
        if(this.music == null) {
            return;
        }

        if(ClientPenguin.getClient().musicMuted) {
            this.music.stop();
            return;
        }

        if(!this.music.isPlaying) {
            this.music.play();
        }
    }

    playSound(key, loop = false) {
        const sound = this.sound.add(key, { loop });
        sound.play();

        this.events.once("shutdown", () => {
            sound.destroy();
        });

        return sound;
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
