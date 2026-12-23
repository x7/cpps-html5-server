import { currentFrame } from "../../missionLayer.js";
import { setUpShopDoors, setUpShopMessages, setUpShopProps } from "../../sportShopParts.js";
import { ITEMS } from "../items.js";
import { Mission8Room } from "../mission8Room.js";

export class SportShopRoom extends Mission8Room {
    create() {
        this.width = 3580;
        this.loops = true;

        // sportshopBackground
        this.add.image(0, 7, "sportshopBackground");
        this.add.image(4000, 7, "sportshopBackgroundPart2");

        // speaker
        const speaker = this.add.sprite(620, 81, "speaker/0001");

        const speakerButton = this.addHitArea(620, 130, "speakerButtonHit");

        // changeRooms
        this.add.image(64, 20, "changeRooms");

        // hangingLight
        const hangingLight = this.add.sprite(3898, -12, "hangingLight/0001");

        const lightButton = this.addHitArea(4005, 220, "lightButtonHit");

        // counter
        this.add.image(3851, 539, "counter");

        // posters
        const posters = this.add.image(5447, 166, "posters");

        // counterWall
        this.add.image(3372, 117, "counterWall");

        // bin
        const bin = this.add.sprite(6497, 459, "bin/0001");

        const binButton = this.addHitArea(6530, 602, "binButtonHit");

        // desk
        this.add.image(5900, 440, "desk");

        // gymBall
        const gymBall = this.add.sprite(4367, 459, "gymBall/0001");

        const gymBallButton = this.addHitArea(4388, 579, "gymBallButtonHit");

        // cabinets
        this.add.image(2418, 64, "cabinets");

        // garysDoor
        this.add.sprite(6843, 130, "garysDoor/0001");

        // cashRegister
        const cashRegister = this.add.sprite(3850, 371, "cashRegister/0001");

        const cashRegisterButton = this.addHitArea(3901, 475, "cashRegisterButtonHit");

        // phone
        const phone = this.add.sprite(4164, 475, "phone/0001");

        // lifePreserver
        this.add.sprite(5489, 521, "lifePreserver/0001");

        // counterThings
        this.add.image(3905, 415, "counterThings");

        // pegs
        const pegs = this.add.sprite(3784, 729, "pegs/0001");

        // skiVillageDoor
        const skiVillageDoor = this.add.sprite(2986, 147, "skiVillageDoor/0001");

        const skiVillageDoorButton = this.addHitArea(3000, 206, "skiVillageDoorButtonHit");
        const garysDoorButton = this.addHitArea(6877, 204, "garysDoorButtonHit");
        const changeRoomsButton = this.addHitArea(751, 367, "changeRoomsButtonHit");
        const phoneButton = this.addHitArea(4165, 527, "phoneButtonHit");

        // hqDoor
        const hqDoor = this.add.sprite(1316, 383, "hqDoor/0001");

        // curtains
        const curtains = this.add.sprite(1317, 384, "curtains/0001");

        const hqDoorButton = this.addHitArea(1313, 355, "hqDoorButtonHit");
        const snowboardsButton = this.addHitArea(2074, 286, "snowboardsButtonHit");
        const wardrobeButton = this.addHitArea(4599, 222, "wardrobeButtonHit");
        const snowboardButton = this.addHitArea(5072, 359, "snowboardButtonHit");
        const lifePreserverButton = this.addHitArea(5510, 525, "lifePreserverButtonHit");
        const gadgetButton = this.addHitArea(5644, 376, "gadgetButtonHit");
        const deskButton = this.addHitArea(6008, 565, "deskButtonHit");
        const cabinetButton = this.addHitArea(5616, 497, "cabinetButtonHit");
        const footWearButton = this.addHitArea(99, 194, "footWearButtonHit");
        const clothesButton = this.addHitArea(1553, 390, "clothesButtonHit");
        const eyeWearButton = this.addHitArea(647, 324, "eyeWearButtonHit");
        const tentSignButton = this.addHitArea(3918, 667, "tentSignButtonHit");
        const floorWrenchButton = this.addHitArea(5897, 736, "floorWrenchButtonHit");

        // Creating animations starts here
        this.createSequence("speaker", 2, 37, { rewind: true });
        this.createSequence("gymBall", 2, 37, { rewind: true });
        this.createSequence("cashRegister", 2, 22);
        this.createSequence("cashRegister", 23, 35, { rewind: true });
        this.createSequence("phone", 2, 55, { rewind: true });
        this.createSequence("hqDoor", 2, 60);
        this.createSequence("curtains", 2, 5, { rewind: true });
        // Creating animations ends here

        this.showOnFrames(gymBall, gymBallButton, 1);
        this.soundOnFrames(cashRegister, "cashRegister", 5, 25);

        // Setting all interactives sprites starts here
        this.makeClickable(pegs);
        // Setting all interactives sprites ends here

        // All interactive events start here
        setUpShopMessages(this, {
            posters, footWearButton, eyeWearButton, changeRoomsButton, clothesButton, snowboardsButton, wardrobeButton,
            cabinetButton, snowboardButton, gadgetButton, deskButton
        });
        setUpShopProps(this, { speaker, speakerButton, phone, phoneButton, bin, binButton });
        setUpShopDoors(this, { hqDoor, hqDoorButton, curtains, skiVillageDoor, skiVillageDoorButton, garysDoorButton });
        lightButton.on("pointerup", () => {
            this.playSound("switch");
            this.goto(hangingLight, 3 - currentFrame(hangingLight));
        });

        cashRegisterButton.on("pointerup", () => this.play(cashRegister, currentFrame(cashRegister) + 1));
        gymBallButton.on("pointerup", () => this.play(gymBall, 2));
        lifePreserverButton.on("pointerup", () => this.showMessage("gadget", "message9"));
        tentSignButton.on("pointerup", () => this.showMessage("sportShop", "message14"));
        floorWrenchButton.on("pointerup", () => this.showMessage("sportShop", "message15"));
        pegs.on("pointerup", () => this.takeItem(ITEMS.pegs, "havePegs", pegs));
        // All interactive events end here

        pegs.visible = !this.state.havePegs;
    }
}
