import { MissionRoom } from "../../missionRoom.js";

const BOING_FRAMES = [
    2, 8, 12, 15, 20, 24, 29, 32, 37, 43, 46, 49, 55, 60, 63, 66,
    71, 77, 80, 83, 88, 94, 97, 100, 105, 111, 114, 117, 128, 131, 145, 162
];

export class PetShopRoom extends MissionRoom {
    create() {
        this.width = 2410;
        this.loops = true;
        this.anchors = { petShop: [{ frame: 1, x: 944, y: 379 }] };

        // petshopBackground
        this.add.image(-2, -2, "petshopBackground");
        this.add.image(3998, -2, "petshopBackgroundPart2");

        const exitDoor = this.addButton("exitDoor", [1544, 55], [1544, 55], [1542, 52]);

        // tankPuffles
        const tankPuffles = this.addLoop(121, 9, "tankPuffles", 321);

        const tankButton = this.addHitArea(206, 104, "tankButtonHit");

        // shelves
        this.add.image(-409, 18, "shelves");
        this.add.image(3591, 18, "shelvesPart2");

        // ballPuffle
        const ballPuffle = this.add.sprite(534, 153, "ballPuffle/0001");

        const ballButton = this.addHitArea(528, 240, "ballButtonHit");

        // redPuffle
        const redPuffle = this.add.sprite(737, 34, "redPuffle/0001");

        const redPuffleButton = this.addHitArea(735, 32, "redPuffleButtonHit");

        // playPen
        this.add.image(759, 38, "playPen");

        // bouncingPuffles
        const bouncingPuffles = this.add.sprite(940, 181, "bouncingPuffles/0001");

        const bounceButton = this.addHitArea(933, 330, "bounceButtonHit");

        // shopWindow
        this.add.image(2090, -15, "shopWindow");

        // cage
        this.add.image(3797, 73, "cage");

        // cagePuffles
        this.addLoop(3872, 168, "cagePuffles", 349);

        // cageBars
        this.add.image(3786, 60, "cageBars");

        // stand
        this.add.image(3478, 116, "stand");

        // swingPuffle
        const swingPuffle = this.add.sprite(3230, 192, "swingPuffle/0001");

        const swingButton = this.addHitArea(3237, 294, "swingButtonHit");

        // shopFront
        this.add.image(3051, 53, "shopFront");

        const pufflesButton = this.addHitArea(2789, 93, "pufflesButtonHit");

        // keeper
        const keeper = this.add.sprite(340, 296, "keeper/0001/0001");
        const keeperPart2 = this.add.sprite(340, 296, "keeperPart2/0001/0001");

        // keeperPart3
        const keeperPart3 = this.add.sprite(340, 296, "keeperPart3/0001/0001");

        // keeperPart4
        const keeperPart4 = this.add.sprite(340, 296, "keeperPart4/0001/0001");
        const keeperButton = this.addZone(750, 356, 337, 435);
        const keeperButton2 = this.addZone(834, 342, 264, 435);

        // Creating animations starts here
        this.createAnimation("ballPuffle/0001", 95);
        this.createAnimation("redPuffle/0001", 65);
        this.createAnimation("bouncingPuffles/0001", 65);
        this.createSequence("tankPuffles", 237, 321);
        this.createSequence("ballPuffle", 2, 32, { rewind: true });
        this.createSequence("redPuffle", 2, 51);
        this.createSequence("redPuffle", 52, 76, { rewind: true });
        this.createSequence("bouncingPuffles", 2, 186, { rewind: true });
        this.createSequence("swingPuffle", 2, 74, { rewind: true });
        this.createAnimation("keeper/0001", 75);
        this.createAnimation("keeper/0002", 58, 0);
        // Creating animations ends here

        for(const pose of ["0003", "0004", "0005", "0006", "0007"]) {
            this.createAnimation(`keeper/${pose}`, 75);
        }

        keeper.labels = { start: 1, shakingBox: 2, start2: 3, default1: 4, greeting: 5, talking: 6, thinking: 7 };
        this.characters = { petShop: keeper };
        this.followFrames(keeper, keeperPart2, keeperPart3, keeperPart4);
        this.showOnFrames(keeper, keeperButton, 1);
        this.showOnFrames(keeper, keeperButton2, 3);
        this.showOnFrames(bouncingPuffles, bounceButton, 1);
        this.soundOnFrames(bouncingPuffles, "boing", ...BOING_FRAMES);
        this.onLoopFrame(keeper, 2, 9, () => this.playSound("shakeBox"));
        this.onLoopFrame(keeper, 2, 58, () => {
            this.game.lockControls(false);
            this.startDialog("petShop", this.state.beachChat ? 2 : 1);
        });

        // All interactive events start here
        keeperButton.on("pointerup", () => {
            this.state.petIntro = true;
            this.game.lockControls(true);
            this.scrollTo(0);
            this.goto(keeper, "shakingBox");
        });

        keeperButton2.on("pointerup", () => {
            this.scrollTo(0);
            this.startDialog("petShop", this.pickLine());
        });

        tankButton.on("pointerup", () => this.play(tankPuffles, 237));
        ballButton.on("pointerup", () => {
            this.play(ballPuffle, 2);
            this.play(redPuffle, 52);
        });

        redPuffleButton.on("pointerup", () => this.play(redPuffle, 2));
        bounceButton.on("pointerup", () => this.play(bouncingPuffles, 2));
        swingButton.on("pointerup", () => this.play(swingPuffle, 2));
        pufflesButton.on("pointerup", () => this.showMessage("petShop", "message1"));
        this.exitButton(exitDoor, "up", () => this.game.goToRoom("plaza", -310));
        // All interactive events end here

        this.goto(keeper, this.state.petIntro ? "start2" : "start");
    }

    pickLine() {
        const { puffleHappy, petChat, beachChat } = this.state;
        if(puffleHappy) {
            return 6;
        }

        if(petChat) {
            return 5;
        }

        return beachChat ? 2 : 1;
    }
}
