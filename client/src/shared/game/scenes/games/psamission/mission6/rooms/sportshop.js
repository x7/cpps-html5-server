import { currentFrame } from "../../missionLayer.js";
import { setUpShopDoors, setUpShopMessages, setUpShopProps } from "../../sportShopParts.js";
import { CrabRoom } from "../crabRoom.js";

export class SportShopRoom extends CrabRoom {
    create() {
        this.width = 3580;
        this.loops = true;

        // sportshopBackground
        this.add.image(0, -43, "sportshopBackground");
        this.add.image(4000, -43, "sportshopBackgroundPart2");

        // speaker
        const speaker = this.add.sprite(620, 31, "speaker/0001");

        const speakerButton = this.addHitArea(620, 80, "speakerButtonHit");

        // changeRooms
        this.add.image(64, -30, "changeRooms");

        // hangingLight
        const hangingLight = this.add.sprite(3898, -62, "hangingLight/0001");

        const lightOffButton = this.addHitArea(4005, 170, "lightOffButtonHit");
        const lightOnButton = this.addHitArea(4005, 170, "lightOnButtonHit");

        // counter
        this.add.image(3851, 489, "counter");

        // posters
        const posters = this.add.image(5447, 116, "posters");

        // counterWall
        this.add.image(4517, 67, "counterWall");

        // bin
        const bin = this.add.sprite(6497, 409, "bin/0001");

        const binButton = this.addHitArea(6530, 552, "binButtonHit");

        // desk
        this.add.image(5900, 390, "desk");

        // gymBall
        const gymBall = this.add.sprite(4367, 409, "gymBall/0001");

        const gymBallButton = this.addHitArea(4388, 529, "gymBallButtonHit");

        // cabinets
        this.add.image(2418, 14, "cabinets");

        // garysDoor
        this.add.image(6843, 76, "garysDoor");

        // cashRegister
        const cashRegister = this.add.sprite(3850, 321, "cashRegister/0001");

        const cashRegisterButton = this.addHitArea(3901, 425, "cashRegisterButtonHit");

        // phone
        const phone = this.add.sprite(4164, 425, "phone/0001");

        // skiVillageDoor
        const skiVillageDoor = this.add.sprite(2986, 99, "skiVillageDoor/0001");

        const skiVillageDoorButton = this.addHitArea(3000, 156, "skiVillageDoorButtonHit");
        const garysDoorButton = this.addHitArea(6877, 154, "garysDoorButtonHit");
        const changeRoomsButton = this.addHitArea(751, 317, "changeRoomsButtonHit");
        const phoneButton = this.addHitArea(4165, 477, "phoneButtonHit");

        // hqDoor
        const hqDoor = this.add.sprite(1316, 333, "hqDoor/0001");

        // curtains
        const curtains = this.add.sprite(1317, 334, "curtains/0001");

        const hqDoorButton = this.addHitArea(1313, 305, "hqDoorButtonHit");
        const snowboardsButton = this.addHitArea(2074, 236, "snowboardsButtonHit");
        const wardrobeButton = this.addHitArea(4599, 172, "wardrobeButtonHit");
        const snowboardButton = this.addHitArea(5072, 309, "snowboardButtonHit");
        const lifePreserverButton = this.addHitArea(5510, 475, "lifePreserverButtonHit");
        const gadgetButton = this.addHitArea(5644, 326, "gadgetButtonHit");
        const deskButton = this.addHitArea(6008, 515, "deskButtonHit");
        const cabinetButton = this.addHitArea(5616, 447, "cabinetButtonHit");
        const footWearButton = this.addHitArea(99, 144, "footWearButtonHit");
        const clothesButton = this.addHitArea(1553, 340, "clothesButtonHit");
        const eyeWearButton = this.addHitArea(647, 274, "eyeWearButtonHit");

        // runningCrab
        const runningCrab = this.add.sprite(3226, 519, "runningCrab/0001");

        // Creating animations starts here
        this.createAnimation("runningCrab/0001", 102);
        this.createSequence("speaker", 2, 37, { rewind: true });
        this.createSequence("gymBall", 2, 37, { rewind: true });
        this.createSequence("cashRegister", 2, 22);
        this.createSequence("cashRegister", 23, 35, { rewind: true });
        this.createSequence("phone", 2, 55, { rewind: true });
        this.createSequence("runningCrab", 2, 36);
        this.createSequence("hqDoor", 2, 60);
        this.createSequence("curtains", 2, 5, { rewind: true });
        // Creating animations ends here

        this.showOnFrames(hangingLight, lightOffButton, 1);
        this.showOnFrames(hangingLight, lightOnButton, 2);
        this.addWalkSound(runningCrab);
        this.showOnFrames(gymBall, gymBallButton, 1);
        this.soundOnFrames(cashRegister, "cashRegister", 5, 25);

        // All interactive events start here
        setUpShopMessages(this, {
            posters, footWearButton, eyeWearButton, changeRoomsButton, clothesButton, snowboardsButton, wardrobeButton,
            cabinetButton, snowboardButton, gadgetButton, deskButton
        });
        setUpShopProps(this, { speaker, speakerButton, phone, phoneButton, bin, binButton });
        setUpShopDoors(this, { hqDoor, hqDoorButton, curtains, skiVillageDoor, skiVillageDoorButton, garysDoorButton });
        lightOffButton.on("pointerup", () => {
            this.playSound("switch", 1, 70);
            this.goto(hangingLight, 2);
        });

        lightOnButton.on("pointerup", () => {
            this.playSound("switch", 1, 70);
            this.goto(hangingLight, 1);
        });

        cashRegisterButton.on("pointerup", () => this.play(cashRegister, currentFrame(cashRegister) + 1));
        gymBallButton.on("pointerup", () => this.play(gymBall, 2));
        lifePreserverButton.on("pointerup", () => this.showMessage("sportShop", "message8"));
        // All interactive events end here

        runningCrab.visible = false;
        if(!this.state.crabEscaped) {
            return;
        }

        this.watchForCrab(runningCrab, {
            left: -1680, right: -920, screenX: -1160, seenFrame: 30, seenIn: ["crabShop", "crabHQ"],
            onSeen: () => this.goto(skiVillageDoor, 1)
        });
        this.onFrame(runningCrab, 2, () => this.goto(skiVillageDoor, 2));
    }
}
