import { ITEMS } from "../items.js";
import { RescueRoom } from "../rescueRoom.js";

export class UndergroundGiftShopRoom extends RescueRoom {
    create() {
        this.width = 2164;
        this.loops = true;
        this.giftShopX = -160;
        this.fixedPose = "fixedBelow";
        this.rescueSteps = {
            sunk: { item: ITEMS.barrel, next: "rise", hint: "message1" },
            sodaStop: { item: ITEMS.net, next: "net", hint: "message7" },
            net: { item: ITEMS.pegs, next: "stakes", hint: "message7" },
            stakes: { item: ITEMS.hammer, next: "hammer", hint: "message7" }
        };

        // uggiftBackground
        this.add.image(-160, -64, "uggiftBackground");
        this.add.image(3840, -64, "uggiftBackgroundPart2");

        // giftShop
        const giftShop = this.add.sprite(529, -554, "giftShop/0001");

        // movingShop
        const movingShop = this.add.sprite(529, -554, "movingShop/0001");

        // pipe
        const pipe = this.add.sprite(1018, -17, "pipe/0001");

        const pipeButton = this.addHitArea(1060, 101, "pipeButtonHit");

        // uggiftFront
        this.add.image(-373, -79, "uggiftFront");
        this.add.image(3627, -79, "uggiftFrontPart2");

        const caveButton = this.addHitArea(3150, 254, "caveButtonHit");
        const closedTunnelButton = this.addZone(931, 374, 377, 355);
        const tunnelButton = this.addZone(894, 356, 455, 381);
        const shopTopButton = this.addZone(732, 281, 763, 361);
        const shopFloorButton = this.addZone(732, 697, 763, 135);
        const shopDoorButton = this.addZone(955, 236, 273, 382);
        const giftShopButton = this.addZone(732, 51, 763, 261);

        // Creating animations starts here
        this.createSequence("pipe", 10, 97);
        this.createFilm("giftShop", 2, 135);
        this.createFilm("giftShop", 3, 58);
        this.createFilm("giftShop", 4, 21);
        this.createFilm("giftShop", 5, 62);
        this.createFilm("giftShop", 6, 190);
        this.createFilm("giftShop", 7, 35);
        this.createFilm("giftShop", 8, 58);
        this.createFilm("giftShop", 9, 64);
        this.createFilm("giftShop", 10, 52);
        // Creating animations ends here

        this.giftShop = giftShop;
        giftShop.labels = {
            sunk: 1, rise: 2, sodaStop: 3, net: 4, stakes: 5, hammer: 6, catchGood: 7, catchNoStakes: 8, catchStakes: 9,
            fall: 10, fixedBelow: 11, fixedAbove: 12
        };
        movingShop.setScale(2);
        this.followFrames(giftShop, movingShop);
        this.showOnFrames(pipe, pipeButton, 1);
        this.showOnFrames(giftShop, shopTopButton, 1);
        this.showOnFrames(giftShop, shopFloorButton, 1);
        this.showOnFrames(giftShop, shopDoorButton, 1);
        this.showOnFrames(giftShop, giftShopButton, 3, 5);
        this.showOnFrames(giftShop, closedTunnelButton, 3, 10);
        this.showOnFrames(giftShop, tunnelButton, 11, 12);
        this.soundOnPose(giftShop, "rise", "sodaSpray", 36, 68, 104);
        this.soundOnPose(giftShop, "sodaStop", "shopBump", 13);
        this.soundOnPose(giftShop, "net", "netSpread", 4);
        this.soundOnPose(giftShop, "stakes", "stakeDrop", 3);
        this.soundOnPose(giftShop, "hammer", "hammerHit", 37, 45, 76, 84, 117, 125, 156, 164);
        this.soundOnPose(giftShop, "catchGood", "shopFall", 11);
        this.soundOnPose(giftShop, "catchGood", "shopFixed", 14);
        this.soundOnPose(giftShop, "catchNoStakes", "shopFall", 2);
        this.soundOnPose(giftShop, "catchStakes", "shopFall", 2);
        this.soundOnPose(giftShop, "fall", "shopFall", 2);
        this.onFrame(pipe, 83, () => {
            this.playSound("pop", 1, 50);
            this.game.lockControls(false);
        });

        this.onPoseEnd(giftShop, "rise", 135, () => this.goto(giftShop, "sodaStop"));
        this.onPoseEnd(giftShop, "sodaStop", 58, () => this.finishStep());
        this.onPoseEnd(giftShop, "net", 21, () => this.finishStep());
        this.onPoseEnd(giftShop, "stakes", 62, () => this.finishStep(ITEMS.pegs));
        this.onPoseEnd(giftShop, "hammer", 190, () => this.goto(giftShop, "catchGood"));
        this.onPoseEnd(giftShop, "catchGood", 35, () => {
            this.finishStep(ITEMS.hammer);
            this.goto(giftShop, "fixedBelow");
        });

        this.onPoseEnd(giftShop, "catchNoStakes", 58, () => this.dropGiftShop("message4"));
        this.onPoseEnd(giftShop, "catchStakes", 64, () => this.dropGiftShop("message5"));
        this.onPoseEnd(giftShop, "fall", 52, () => this.dropGiftShop("message8"));

        // All interactive events start here
        giftShopButton.on("pointerup", () => this.clickGiftShop());
        shopFloorButton.on("pointerup", () => this.clickGiftShop());
        shopTopButton.on("pointerup", () => {
            this.showMessage(this.emptyHanded ? "giftShopAnim" : "misc", this.emptyHanded ? "message1" : "message8");
        });

        shopDoorButton.on("pointerup", () => {
            if(!this.state.pipeMoved) {
                this.showMessage("underground", "message1");
                return;
            }

            this.game.goToRoom("giftshop", -1530);
        });

        this.exitButton(closedTunnelButton, "up", () => this.showMessage("underground", "message5"));
        this.exitButton(tunnelButton, "up", () => this.game.goToRoom("ugboiler", -610));
        this.exitButton(caveButton, "up", () => this.leaveMaze());
        pipeButton.on("pointerup", () => {
            this.useItem(ITEMS.wrench, () => {
                this.state.pipeMoved = true;
                this.game.lockControls(true);
                this.playSound("wrench");
                this.play(pipe, 10);
            }, () => this.showMessage("underground", this.state.giftShopFixed ? "message4" : "message2"));
        });
        // All interactive events end here

        this.goto(pipe, this.state.pipeMoved ? 97 : 1);
        this.goto(giftShop, this.state.giftShopFixed || "sunk");
    }

    startStep(pose) {
        const { state } = this;
        if(pose === "rise" && state.pressureLevel < 3) {
            this.game.heldItem = ITEMS.barrel;
            this.showMessage("giftShopAnim", "message6");

            return;
        }

        state.pressureLevel = 1;
        super.startStep(pose);
    }

    leaveMaze() {
        this.state.mazeChoices.pop();
        this.game.goToRoom("maze", -290);
    }
}
