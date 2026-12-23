import { currentFrame } from "../../missionLayer.js";
import { isMessy, isShopSunk, Mission8Room } from "../mission8Room.js";

export class GiftShopRoom extends Mission8Room {
    static extraLayers(state) {
        return [isMessy(state) ? "giftshopmessy" : "giftshopclean"];
    }

    create() {
        this.width = 3791;
        this.loops = true;

        // giftshopBackground
        this.add.image(0, -56, "giftshopBackground");
        this.add.image(4000, -56, "giftshopBackgroundPart2");

        // speaker
        const speaker = this.add.sprite(658, 22, "speaker/0001");

        const speakerButton = this.addHitArea(658, 74, "speakerButtonHit");

        // shelves
        this.add.image(43, -64, "shelves");

        // counter
        this.add.image(4043, -64, "counter");

        // hangingLight
        const hangingLight = this.add.sprite(4128, -64, "hangingLight/0001");

        const lightButton = this.addHitArea(4248, 177, "lightButtonHit");

        // ceiling
        this.add.image(42, -83, "ceiling");
        this.add.image(4042, -83, "ceilingPart2");

        // townDoor
        const townDoor = this.add.sprite(3162, 92, "townDoor/0001");

        // officeDoor
        const officeDoor = this.add.sprite(7245, 74, "officeDoor/0001");

        // vaultWall
        this.add.image(6156, -24, "vaultWall");

        // cashRegister
        const cashRegister = this.add.sprite(4080, 332, "cashRegister/0001");

        const cashRegisterButton = this.addHitArea(4134, 442, "cashRegisterButtonHit");

        // phone
        const phone = this.add.sprite(4412, 442, "phone/0001");

        const phoneButton = this.addHitArea(4427, 493, "phoneButtonHit");
        const townDoorButton = this.addHitArea(3197, 182, "townDoorButtonHit");
        const officeDoorButton = this.addHitArea(7298, 182, "officeDoorButtonHit");
        const changeRoomButton = this.addHitArea(799, 337, "changeRoomButtonHit");
        const bootsButton = this.addHitArea(5816, 179, "bootsButtonHit");
        const vaultButton = this.addHitArea(6325, 110, "vaultButtonHit");

        // Creating animations starts here
        this.createSequence("speaker", 2, 37, { rewind: true });
        this.createSequence("cashRegister", 2, 22);
        this.createSequence("cashRegister", 23, 35, { rewind: true });
        this.createSequence("phone", 2, 55, { rewind: true });
        // Creating animations ends here

        this.soundOnFrames(speaker, "bump", 3, 15, 27);
        this.soundOnFrames(cashRegister, "cashRegister", 5, 25);

        // All interactive events start here
        speakerButton.on("pointerup", () => this.play(speaker, 2));
        phoneButton.on("pointerup", () => this.play(phone, 2));
        cashRegisterButton.on("pointerup", () => this.pressCashRegister(cashRegister));
        lightButton.on("pointerup", () => {
            this.playSound("switch");
            this.goto(hangingLight, 3 - currentFrame(hangingLight));
        });

        townDoorButton.on("pointerover", () => this.goto(townDoor, 2));
        townDoorButton.on("pointerout", () => this.goto(townDoor, 1));
        this.exitButton(townDoorButton, "up", () => this.leaveShop());
        officeDoorButton.on("pointerover", () => this.goto(officeDoor, 2));
        officeDoorButton.on("pointerout", () => this.goto(officeDoor, 1));
        this.exitButton(officeDoorButton, "up", () => this.game.goToRoom("giftshopoffice", -1520));
        changeRoomButton.on("pointerup", () => this.showMessage("giftShop", "message1"));
        bootsButton.on("pointerup", () => this.showMessage("giftShop", "message2"));
        vaultButton.on("pointerup", () => this.showMessage("giftShop", "message3"));
        // All interactive events end here
    }

    leaveShop() {
        if(!isShopSunk(this.state)) {
            this.game.goToRoom("town", -750);
            return;
        }

        if(this.state.pipeMoved) {
            this.game.goToRoom("uggift", -200);
            return;
        }

        this.showMessage("giftShop", "message20");
    }

    pressCashRegister(cashRegister) {
        const frame = currentFrame(cashRegister);
        if(frame === 1 || frame === 22) {
            this.play(cashRegister, frame + 1);
        }
    }
}
