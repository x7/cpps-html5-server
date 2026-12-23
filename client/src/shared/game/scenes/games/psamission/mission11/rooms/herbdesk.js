import { Mission11Room } from "../mission11Room.js";

export class HerbDeskRoom extends Mission11Room {
    create() {
        this.width = 3000;
        this.loops = true;
        this.anchors = { herb: [{ frame: 1, x: 1829, y: 378 }, { frame: 4, x: 1886, y: 338 }, { frame: 6, x: 1905, y: 338 }] };

        // herbdeskBackground
        this.add.image(-18, -191, "herbdeskBackground");
        this.add.image(3982, -191, "herbdeskBackgroundPart2");

        // farHills
        this.add.image(-30, 72, "farHills").setScale(2);

        // cornField
        this.add.image(-93, -135, "cornField");
        this.add.image(3907, -135, "cornFieldPart2");

        // torch1
        this.addLoop(4437, 206, "torch1", 11);

        // torchStand1
        this.add.image(4431, 406, "torchStand1");

        // torch2
        this.addLoop(3955, 190, "torch2", 11);

        // torchStand2
        this.add.image(3949, 390, "torchStand2");

        // campFront
        this.add.image(73, 485, "campFront");
        this.add.image(4073, 485, "campFrontPart2");

        // chair
        const chair = this.add.sprite(2232, 198, "chair/0001");

        // herb
        const herb = this.add.sprite(1354, 238, "herb/0001/0001");
        const herbPart2 = this.add.sprite(1354, 238, "herbPart2/0001/0001");

        // herbPart3
        const herbPart3 = this.add.sprite(1354, 238, "herbPart3/0001/0001");

        // herbPart4
        const herbPart4 = this.add.sprite(1354, 238, "herbPart4/0001/0001");

        const plugButton = this.addHitArea(1450, 669, "plugButtonHit");
        const chairButton = this.addHitArea(2324, 376, "chairButtonHit");
        const klutzyButton = this.addHitArea(1392, 442, "klutzyButtonHit");
        const exitPath = this.addHitArea(4079, 304, "exitPathHit");

        // Creating animations starts here
        this.createAnimation("herb/0001", 105);
        this.createAnimation("herb/0002", 76);
        this.createLoopWithIntro("herb/0003", 11, 76);
        this.createLoopWithIntro("herb/0008", 19, 76);
        this.createLoopWithIntro("herb/0006", 21, 76);
        this.createLoopWithIntro("herb/0009", 23, 76);
        this.createLoopWithIntro("herb/0007", 52, 76);
        this.createLoopWithIntro("herb/0010", 61, 76);
        this.createLoopWithIntro("herb/0004", 39, 127);
        this.createAnimation("herb/0005", 124);
        this.createPoses("herb", 88, [11, 12], 22);
        // Creating animations ends here

        herb.labels = {
            start1: 1, herbertTalking: 2, herbertAgent: 3, herbertLaugh: 4, unPlug: 5, herbertTalking2: 6,
            herbertListening2: 7, herbertTalking3: 8, herbertTalkPhone: 9, herbertTalkGesture: 10, pressButton: 11
        };
        this.followFrames(herb, herbPart2, herbPart3, herbPart4);
        this.characters = { herb: herb };
        this.busyPoses = ["pressButton"];
        this.herb = herb;
        this.chair = chair;
        this.soundOnPose(herb, "start1", "keyTap", 16, 19, 22, 25, 28, 31, 34, 37, 40, 43, 46, 49, 52, 55, 58, 61);
        this.soundOnPose(herb, "start1", "klutzySnap", 19);
        this.soundOnPose(herb, "start1", "klutzyStep", 38, 57, 72);
        this.soundOnPose(herb, "pressButton", "switch", 9);
        this.soundOnFrames(chair, "beamDown", 27);
        this.onPoseEnd(herb, "start1", 30, () => this.startDialog("herb", 1));
        this.onPoseEnd(herb, "unPlug", 49, () => {
            this.scrollTo(-580);
            this.startDialog("herb", 2);
        });

        this.onPoseEnd(herb, "pressButton", 13, () => {
            this.scrollTo(-680);
            this.play(chair, 2, () => this.sendToHQ());
        });

        // All interactive events start here
        plugButton.on("pointerup", () => this.pullPlug());
        this.exitButton(exitPath, "up", () => this.showMessage("herbDesk", "message1"));
        chairButton.on("pointerup", () => this.showMessage("herbDesk", "message3"));
        klutzyButton.on("pointerup", () => this.showMessage("herbDesk", "message2"));
        // All interactive events end here
    }

    enter() {
        super.enter();
        this.playSound("fire", 999);
        this.state.inHerbCamp = true;
        this.scrollTo(-580);
        this.game.lockControls(true);
        this.goto(this.herb, "start1");
    }

    pullPlug() {
        this.playSound("pop", 1, 75);
        this.scrollTo(-580);
        this.game.lockControls(true);
        this.goto(this.herb, "unPlug");
    }

    sendToHQ() {
        const { state, game } = this;
        state.computerHacked = false;
        state.inHerbCamp = false;
        game.lockControls(false);
        game.goToRoom("hq");
    }
}
