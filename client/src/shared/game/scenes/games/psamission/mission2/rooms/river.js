import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class RiverRoom extends MissionRoom {
    create() {
        this.width = 1988;

        // riverBackground
        this.add.image(-4, 0, "riverBackground");
        this.add.image(3996, 0, "riverBackgroundPart2");

        // water
        const water = this.add.sprite(-4, 566, "water/0001");

        // ripples
        this.addLoop(358, 594, "ripple1", 30);
        this.addLoop(1051, 548, "ripple2", 30);
        this.addLoop(991, 533, "ripple3", 30);
        this.addLoop(464, 831, "ripple4", 30);
        this.addLoop(152, 638, "ripple5", 30);
        this.addLoop(-38, 687, "ripple6", 30);
        this.addLoop(750, 550, "ripple7", 30);
        this.addLoop(651, 565, "ripple8", 30);
        this.addLoop(1207, 545, "ripple9", 30);
        this.addLoop(1369, 538, "ripple10", 30);
        this.addLoop(1306, 554, "ripple11", 30);

        // riverLayer44
        this.add.image(602, 556, "riverLayer44");

        // frontRipple
        this.addLoop(809, 543, "frontRipple", 30);

        // riverLayer82
        this.add.image(-17, 22, "riverLayer82");
        this.add.image(3983, 22, "riverLayer82Part2");

        // fishJump
        this.fishJump = this.add.sprite(364, 226, "fishJump/0001");
        const fishJumpButton = this.addHitArea(432, 716, "fishJumpButtonHit");
        const clearing1Exit = this.addHitArea(3354, 349, "clearing1ExitHit", false);
        const outsideCaveExit = this.addHitArea(2088, 349, "outsideCaveExitHit", false);

        // fishingMc
        const fishingMc = this.add.sprite(-18, -52, "fishingMc/0001");
        const fishingBlocker = this.addBlocker(-18, -52, "fishingBlocker");

        const fishingFishButton = this.addHitArea(1077, 526, "fishingFishButtonHit");

        // fishMc
        const fishMc = this.add.sprite(1111, 710, "fishMc/0001");

        // potMc
        const potMc = this.add.sprite(-276, -23, "potMc/0001");
        const potBlocker = this.addBlocker(-276, -23, "potBlocker");

        // woodMc
        const woodMc = this.add.sprite(2621, 561, "woodMc/0001");

        // Creating animations starts here
        this.createSequence("fishingMc", 2, 230);
        this.createSequence("potMc", 2, 81);
        // Creating animations ends here

        this.showOnFrames(this.fishJump, fishJumpButton, 71, 95);
        this.showOnFrames(fishingMc, fishingBlocker, 2, 228);
        this.showOnFrames(fishingMc, fishingFishButton, 151, 163);
        this.showOnFrames(potMc, potBlocker, 2, 80);
        this.onFrame(fishingMc, 2, () => this.game.lockControls(true));
        this.soundOnFrames(fishingMc, "fishingline", 45);
        this.soundOnFrames(fishingMc, "RVsnd98", 51);
        this.soundOnFrames(fishingMc, "splash", 150);
        this.soundOnFrames(fishingMc, "RVsnd142", 163);
        this.onFrame(fishingMc, 230, () => {
            this.game.lockControls(false);
            this.game.heldItem = ITEMS.fishingRod;
            this.showMessage("river", "message11");
            this.state.caughtFish = true;
            fishMc.visible = true;
        });
        this.onFrame(potMc, 2, () => this.game.lockControls(true));
        this.soundOnFrames(potMc, "RVsnd153", 3);
        this.soundOnFrames(potMc, "scoopwater", 26);
        this.soundOnFrames(potMc, "RVsnd153", 73);
        this.onFrame(potMc, 81, () => {
            this.game.lockControls(false);
            this.state.gotWater = true;
            this.game.heldItem = ITEMS.potOfWater;
            this.showMessage("river", "message10");
        });

        // Setting all interactives sprites starts here
        this.makeClickable(water);
        this.makeClickable(fishMc);
        this.makeClickable(woodMc);
        // Setting all interactives sprites ends here

        // All interactive events start here
        water.on("pointerup", () => this.useWater(potMc, fishingMc));
        fishJumpButton.on("pointerup", () => this.showMessage("river", "message12"));
        fishingFishButton.on("pointerup", () => this.showMessage("river", "message12"));

        this.exitButton(clearing1Exit, "up", () => this.leaveTo("clearing1", 760));
        this.exitButton(outsideCaveExit, "up", () => this.leaveTo("outsidecave", 800));

        fishMc.on("pointerup", () => this.takeItem(ITEMS.fish, "gotFish", fishMc));

        woodMc.on("pointerup", () => {
            this.showMessage("river", "message1");
            this.takeItem(ITEMS.log, "gotWood", woodMc);
        });
        // All interactive events end here

        fishMc.visible = this.state.caughtFish && !this.state.gotFish;
        woodMc.visible = !this.state.gotWood;
        this.fishFrame = 0;
    }

    useWater(potMc, fishingMc) {
        const game = this.game;
        this.heldAction("river", {
            [ITEMS.nothing]: "message2",
            [ITEMS.pot]: () => {
                game.heldItem = ITEMS.nothing;
                this.play(potMc, 2);
                this.scrollTo(-20);
            },
            [ITEMS.baitedRod]: this.state.caughtFish ? "message3" : () => {
                game.heldItem = ITEMS.nothing;
                this.play(fishingMc, 2);
                this.scrollTo(-280);
            },
            [ITEMS.fishingRod]: this.state.caughtFish ? "message3" : "message4",
            [ITEMS.ski]: "message5",
            [ITEMS.berry]: "message7",
            [ITEMS.log]: "message6",
            [ITEMS.fish]: "message8"
        }, "message9");
    }

    leaveTo(room, puffleX) {
        this.game.shell.missionLayer.setPuffleX(puffleX);
        this.game.goToRoom(room, -620);
    }

    enter() {
        this.game.shell.missionLayer.setPuffleX(1240);
        super.enter();
        this.playSound("streamloop", 32767);
    }

    tick() {
        let frame = this.fishFrame + 1;
        if(frame > 116 || frame === 45) {
            frame = 1;
        }

        if(frame === 1) {
            frame = this.randomFishFrame();
        }

        this.fishFrame = frame;
        this.goto(this.fishJump, frame);
        if(frame === 71 || frame === 91) {
            this.playSound("splash");
        }
    }

    randomFishFrame() {
        let frame = 45;
        while(frame === 45) {
            frame = Math.floor(Math.random() * 50) + 1;
        }

        return frame;
    }
}
