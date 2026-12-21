import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class SportShopRoom extends MissionRoom {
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

        // counterWall
        this.add.image(3851, 67, "counterWall");

        // bin
        const bin = this.add.sprite(6497, 409, "bin/0001");

        const binButton = this.addHitArea(6530, 552, "binButtonHit");

        // cabinets
        this.add.image(4408, 390, "cabinets");

        // garysDoor
        const garysDoor = this.add.sprite(6843, 80, "garysDoor/0001");

        // skiVillageDoor
        const skiVillageDoor = this.add.sprite(2986, 97, "skiVillageDoor/0001");

        // cashRegister
        const cashRegister = this.add.sprite(3850, 321, "cashRegister/0001");

        const cashRegisterButton = this.addHitArea(3901, 425, "cashRegisterButtonHit");

        // phone
        const phone = this.add.sprite(4164, 425, "phone/0001");

        const phoneButton = this.addHitArea(4177, 481, "phoneButtonHit");

        // pantsMc
        const pantsMc = this.add.sprite(5228, 339, "pantsMc/0001");

        const pantsButton = this.addHitArea(5260, 460, "pantsButtonHit");
        const skiVillageDoorButton = this.addHitArea(3000, 156, "skiVillageDoorButtonHit");
        const garysDoorButton = this.addHitArea(6877, 154, "garysDoorButtonHit");
        const changeRoomsButton = this.addHitArea(751, 317, "changeRoomsButtonHit");

        // hqCurtain
        this.add.image(1317, 334, "hqCurtain");

        const hqDoorButton = this.addHitArea(1299, 307, "hqDoorButtonHit");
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

        // Creating animations starts here
        this.createSequence("speaker", 2, 37, { rewind: true });
        this.createSequence("cashRegister", 2, 22);
        this.createSequence("cashRegister", 23, 35, { rewind: true });
        this.createSequence("phone", 2, 55, { rewind: true });
        this.createSequence("pantsMc", 2, 28);
        // Creating animations ends here

        this.showOnFrames(hangingLight, lightOffButton, 1);
        this.showOnFrames(hangingLight, lightOnButton, 2);
        this.showOnFrames(pantsMc, pantsButton, 1);
        this.soundOnFrames(speaker, "bump", 3, 15, 27);
        this.soundOnFrames(cashRegister, "cashRegister", 5, 25);
        this.soundOnFrames(pantsMc, "pantsFall", 15);
        this.onFrame(pantsMc, 28, () => this.showMessage("sportShop", "message11"));

        // All interactive events start here
        speakerButton.on("pointerup", () => this.play(speaker, 2));
        phoneButton.on("pointerup", () => this.play(phone, 2));
        binButton.on("pointerup", () => this.goto(bin, currentFrame(bin) % 4 + 1));

        lightOffButton.on("pointerup", () => {
            this.playSound("switch", 1, 70);
            this.goto(hangingLight, 2);
        });

        lightOnButton.on("pointerup", () => {
            this.playSound("switch", 1, 70);
            this.goto(hangingLight, 1);
        });

        cashRegisterButton.on("pointerup", () => {
            if(!cashRegister.anims.isPlaying) {
                this.play(cashRegister, currentFrame(cashRegister) + 1);
            }
        });


        pantsButton.on("pointerup", () => {
            if(!this.emptyHanded) {
                return;
            }

            this.takeItem(ITEMS.belt, "haveBelt");
            this.play(pantsMc, 2);
        });

        skiVillageDoorButton.on("pointerover", () => this.goto(skiVillageDoor, 2));
        skiVillageDoorButton.on("pointerout", () => this.goto(skiVillageDoor, 1));
        garysDoorButton.on("pointerover", () => this.goto(garysDoor, 2));
        garysDoorButton.on("pointerout", () => this.goto(garysDoor, 1));
        this.exitButton(skiVillageDoorButton, "up", () => this.game.goToRoom("skivillage", -1140));
        this.exitButton(garysDoorButton, "up", () => this.game.goToRoom("groom", -1520));
        this.exitButton(hqDoorButton, "up", () => this.game.goToRoom("hq", -1420));
        changeRoomsButton.on("pointerup", () => this.showMessage("sportShop", "message1"));
        snowboardsButton.on("pointerup", () => this.showMessage("sportShop", "message2"));
        wardrobeButton.on("pointerup", () => this.showMessage("sportShop", "message3"));
        snowboardButton.on("pointerup", () => this.showMessage("sportShop", "message4"));
        lifePreserverButton.on("pointerup", () => this.showMessage("sportShop", "message5"));
        gadgetButton.on("pointerup", () => this.showMessage("sportShop", "message6"));
        deskButton.on("pointerup", () => this.showMessage("sportShop", "message7"));
        cabinetButton.on("pointerup", () => this.showMessage("sportShop", "message3"));
        footWearButton.on("pointerup", () => this.showMessage("sportShop", "message8"));
        clothesButton.on("pointerup", () => this.showMessage("sportShop", "message9"));
        eyeWearButton.on("pointerup", () => this.showMessage("sportShop", "message10"));
        // All interactive events end here

        this.goto(pantsMc, this.state.haveBelt ? 30 : 1);
    }
}
