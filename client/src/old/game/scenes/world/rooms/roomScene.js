import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import MovementManager from '../../../penguin/movementManager.js';
import { RoomMouseMovement } from '../../../inputs/roomMouseMovement.js';
import { RoomKeyPressed } from '../../../inputs/roomKeyPressed.js';
import { SCENE_INTERFACE } from '../../sceneNames.js';
import { buyItem } from "../../prompt/buyItemHelper.js";
import { addRoomPins } from "../../../../../shared/game/scenes/world/rooms/roomPins.js";
import { addPlayer } from "./roomSceneHelper.js";
import { hitTest } from "../../../../../shared/game/scenes/world/rooms/roomHitTest.js";

export { FOREGROUND_DEPTH } from '../../../../../shared/game/roomDepth.js';

export class RoomScene extends BaseScene {
    constructor(key, roomName) {
        super(key);
        this.roomName = roomName;
    }

    init(data) {
        super.init(data);
        this.spawnX = data.x;
        this.spawnY = data.y;
        this.pins = data.pins ?? [];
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
        this.assetManager.memory.unloadOldClothing();

        this.client = ClientPenguin.getClient();
        this.client.createPenguin(this, this.spawnX ?? spawnX, this.spawnY ?? spawnY);

        this.movementManager = new MovementManager(this);
        this.roomMouseMovement = new RoomMouseMovement(this, this.client);
        this.roomKeyPressed = new RoomKeyPressed(this, this.client);

        const waiting = this.waitingPlayers ?? [];
        this.waitingPlayers = null;
        for(const player of waiting) {
            addPlayer(this, player);
        }

        addRoomPins(this, buyItem);

        this.sceneManager.launch(SCENE_INTERFACE);
        this.startUpdate = true;
    }

    isOverButton() {
        return false;
    }

    isOnTrigger(trigger, x, y) {
        return hitTest(this, trigger, x, y);
    }

    update() {
        if(!this.startUpdate) {
            return;
        }

        this.movementManager.update(this.game.loop.delta);
    }
}
