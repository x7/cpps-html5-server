import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import eventEmitter from "../../../../util/eventEmitter";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { RoomMouseMovement } from "../../../inputs/roomMouseMovement";
import { RoomKeyPressed } from "../../../inputs/roomKeyPressed";
import MovementManager from "../../../penguin/movementManager";
import { SCENE_INTERFACE } from "../../sceneNames";
import { buyItem } from "../../prompt/buyItemHelper";
import { addRoomPins } from "../../../../../shared/game/scenes/world/rooms/roomPins.js";
import { refreshNuggetHud } from "../../../quests/goldPuffleQuest.js";
import { onWalkingTrigger } from "../triggers/walkingTrigger";
import { runTrigger, checkHitTriggers } from "./roomSceneHelper.js";

export class RoomScene extends BaseScene {
    constructor(key) {
        super(key);
    }

    init(data) {
        super.init(data);

        this.pins = data.pins ?? [];

        // Triggers
        this.triggers = [];
        this.hitTriggers = [];
        this.triggerSteps = {};
        this.triggerWalks = {};
        this.physicsSteps = 0;
        this.startUpdate = false;
    }

    createContent(scene) {
        this.assetManager.memory.unloadOldClothing();

        this.client = ClientPenguin.getClient();
        eventEmitter.emit("scene-spawn-player-event", scene);

        this.movementManager = new MovementManager();
        this.roomMouseMovementManager = new RoomMouseMovement(this, this.client);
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

                this.physics.add.overlap(this.client.body, triggerImage, () => runTrigger(this, callback));
            }
        }

        this.physics.world.on("worldstep", () => {
            this.physicsSteps += 1;
            if(this.collisionMap != null) {
                onWalkingTrigger(this);
            }

            checkHitTriggers(this);
        });

        addRoomPins(this, buyItem);

        // Load interface
        this.sceneManager.launch(SCENE_INTERFACE);
        if(this.sceneManager.isActive(SCENE_INTERFACE)) {
            this.sceneManager.sendToTop(SCENE_INTERFACE);
        }

        refreshNuggetHud();

        // add a shutdown event for stopping all music once this is called
        this.events.once("shutdown", this.audioManager.stopAllMusic, this.audioManager);
        this.startUpdate = true;
    }

    update() {
        if(!this.startUpdate) {
            return;
        }

        this.movementManager.update(this.game.loop.rawDelta);
    }
}
