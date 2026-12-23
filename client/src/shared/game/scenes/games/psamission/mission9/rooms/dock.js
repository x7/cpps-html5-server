import Phaser from "phaser";
import { ITEMS } from "../items.js";
import { Mission9Room } from "../mission9Room.js";

const HANDLE_X = 740;
const HANDLE_Y = 365;
const PULL_LIMIT = 200;
const RESTING_DISTANCE = 40;
const START_DISTANCE = 200;
const START_TIME = 500;
const PULL_SOUND_GAP = 200;

export class DockRoom extends Mission9Room {
    create() {
        this.width = 3139;
        this.loops = true;
        this.anchors = { mechanicPeng: [{ frame: 1, x: 629, y: 337 }, { frame: 2, x: 543, y: 365 }] };

        // dockBackground
        this.add.image(-2, 20, "dockBackground");
        this.add.image(3998, 20, "dockBackgroundPart2");

        // searchLight
        this.addLoop(640, 348, "searchLight", 80);

        // dockFront
        this.add.image(0, 80, "dockFront");
        this.add.image(4000, 80, "dockFrontPart2");

        // searchLight1
        this.addLoop(4504, 87, "searchLight1", 69);

        // searchLight2
        this.addLoop(4672, 124, "searchLight2", 69);

        // town
        this.add.image(1939, 199, "town");

        // tubes
        const tubes = this.add.sprite(153, 287, "tubes/0001");

        const tubesButton = this.addHitArea(195, 410, "tubesButtonHit");

        // mechanicPeng
        const mechanicPeng = this.add.sprite(442, 261, "mechanicPeng/0001/0001");
        const mechanicPengPart2 = this.add.sprite(442, 261, "mechanicPengPart2/0001/0001");

        // mechanicPengPart3
        const mechanicPengPart3 = this.add.sprite(442, 261, "mechanicPengPart3/0001/0001");

        // mechanicPengPart4
        const mechanicPengPart4 = this.add.sprite(442, 261, "mechanicPengPart4/0001/0001");

        // boatBack
        this.add.image(476, 424, "boatBack");

        // pump
        const pump = this.add.sprite(473, 550, "pump/0001");

        const pumpButton = this.addHitArea(474, 549, "pumpButtonHit");
        const skiVillageButton = this.addHitArea(2409, 268, "skiVillageButtonHit");
        const beachButton = this.addHitArea(1587, 284, "beachButtonHit");
        const townButton = this.addHitArea(4303, 244, "townButtonHit");

        // smoke
        const smoke = this.add.sprite(591, 170, "smoke/0001");
        const mechanicButton = this.addZone(520, 286, 177, 207);
        const mechanicButton2 = this.addZone(473, 282, 196, 248);

        // cable
        const cable = this.place(this.scene.add.rectangle(HANDLE_X, HANDLE_Y, 1, 4, 0x000000));
        cable.setOrigin(0, 0.5);

        // pullHandle
        const pullHandle = this.add.image(HANDLE_X, HANDLE_Y, "pullHandle");
        pullHandle.setDisplayOrigin(26, 19).setAngle(118);

        // Creating animations starts here
        this.createSequence("tubes", 2, 33, { rewind: true });
        this.createSequence("smoke", 2, 9);
        this.createAnimation("mechanicPeng/0001", 21);
        this.createPoses("mechanicPeng", 76, [3, 5, 8, 10, 13, 14]);
        this.createLoopWithIntro("mechanicPeng/0004", 9, 64);
        this.createLoopWithIntro("mechanicPeng/0006", 8, 63);
        this.createLoopWithIntro("mechanicPeng/0007", 6, 61);
        this.createLoopWithIntro("mechanicPeng/0009", 5, 60);
        this.createFilm("mechanicPeng", 2, 96);
        this.createFilm("mechanicPeng", 11, 21);
        this.createFilm("mechanicPeng", 12, 36);
        // Creating animations ends here

        mechanicPeng.labels = {
            default: 1, turningAround: 2, sadTalking: 3, sadListening: 4, sadTalking2: 5, sadListening2: 6, watching: 7,
            jumpTalking: 8, excitedListening: 9, fixedTalking: 10, turningBack: 11, foldingRope: 12, ropeTalking: 13,
            ropeListening: 14
        };
        this.followFrames(mechanicPeng, mechanicPengPart2, mechanicPengPart3, mechanicPengPart4);
        this.characters = { mechanicPeng: mechanicPeng };
        this.busyPoses = ["turningAround"];
        this.pullHandle = pullHandle;
        this.cable = cable;
        this.smoke = smoke;
        this.lastPullSound = 0;
        this.restedAt = 0;
        this.showOnFrames(mechanicPeng, mechanicButton, 1);
        this.showOnFrames(mechanicPeng, mechanicButton2, 14);
        this.onPoseEnd(mechanicPeng, "turningAround", 21, () => {
            this.startDialog("mechanicPeng", this.state.askedAboutPump ? 3 : 2);
        });

        this.onPoseEnd(mechanicPeng, "turningBack", 21, () => this.goto(mechanicPeng, "default"));
        this.onPoseEnd(mechanicPeng, "foldingRope", 35, () => this.goto(mechanicPeng, "ropeListening"));

        // Setting all interactives sprites starts here
        this.makeClickable(pullHandle);
        this.scene.input.setDraggable(pullHandle);
        // Setting all interactives sprites ends here

        // All interactive events start here
        mechanicButton.on("pointerdown", () => this.talkTo("mechanicPeng", 1, -10));
        mechanicButton2.on("pointerdown", () => this.talkTo("mechanicPeng", 9, -10));
        pullHandle.on("dragstart", () => {
            this.pulling = this.state.tryFixBoat;
            this.lastY = null;
        });

        pullHandle.on("drag", (pointer, dragX, dragY) => this.pullCable(dragX, dragY));
        pullHandle.on("dragend", () => this.releaseCable());
        pumpButton.on("pointerdown", () => this.takePump(pump, pumpButton));
        tubesButton.on("pointerup", () => this.play(tubes, 2));
        this.exitButton(beachButton, "up", () => this.game.goToRoom("beach"));
        this.exitButton(skiVillageButton, "up", () => this.game.goToRoom("skivillage", -1410));
        this.exitButton(townButton, "up", () => this.game.goToRoom("town", -80));
        // All interactive events end here

        smoke.visible = false;
        cable.visible = false;
        this.showObjects([pump, pumpButton], !this.state.gotPump);
        this.goto(mechanicPeng, this.state.allowedPump ? "ropeListening" : "default");
    }

    pullCable(x, y) {
        if(!this.pulling) {
            return;
        }

        const { pullHandle, cable } = this;
        const { now } = this.scene.time;
        const left = Phaser.Math.Clamp(x, HANDLE_X - PULL_LIMIT, HANDLE_X + PULL_LIMIT);
        const top = Phaser.Math.Clamp(y, HANDLE_Y - PULL_LIMIT, HANDLE_Y + PULL_LIMIT);
        const distance = Phaser.Math.Distance.Between(left, top, HANDLE_X, HANDLE_Y);
        const angle = Phaser.Math.Angle.Between(HANDLE_X, HANDLE_Y, left, top);
        this.moveTo(pullHandle, left, top);
        pullHandle.setRotation(angle + Math.PI);
        cable.setSize(distance, 4).setRotation(angle);
        cable.visible = true;
        if(this.lastY != null && y < this.lastY && now - this.lastPullSound >= PULL_SOUND_GAP) {
            this.playSound("pullStartSound");
            this.lastPullSound = now;
        }

        this.lastY = y;
        if(distance < RESTING_DISTANCE) {
            this.restedAt = now;
        }

        if(distance >= START_DISTANCE && now - this.restedAt < START_TIME) {
            this.startMotor();
        }
    }

    releaseCable() {
        if(!this.pulling) {
            return;
        }

        this.pulling = false;
        this.cable.visible = false;
        this.scene.tweens.add({ targets: this.pullHandle, homeX: HANDLE_X, y: HANDLE_Y, duration: 200 });
    }

    startMotor() {
        this.releaseCable();
        this.state.tryFixBoat = false;
        this.smoke.visible = true;
        this.play(this.smoke, 2);
        this.playSound("runMotorSound", 999);
        this.chatTo("mechanicPeng", 6, -10);
    }

    takePump(pump, pumpButton) {
        if(this.state.allowedPump) {
            this.takeItem(ITEMS.pump, "gotPump", pump, pumpButton);
            return;
        }

        this.showMessage("beach", "message6");
    }
}
