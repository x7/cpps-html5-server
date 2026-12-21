import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";

export class GiftShopRoom extends MissionRoom {
    create() {
        this.width = 3791;
        this.loops = true;
        this.anchors = {
            rookie: [
                { frame: 2, x: 6286, y: 486 },
                { frame: 115, x: 7093, y: 494 },
                { frame: 236, x: 6754, y: 486 },
                { frame: 239, x: 6795, y: 493 },
                { frame: 351, x: 6297, y: 504 }
            ]
        };

        // giftshopBackground
        this.add.image(0, -103, "giftshopBackground");
        this.add.image(4000, -103, "giftshopBackgroundPart2");

        // speaker
        const speaker = this.add.sprite(658, 24, "speaker/0001");

        const speakerButton = this.addHitArea(658, 76, "speakerButtonHit");

        // shelves
        this.add.image(70, -40, "shelves");

        // counter
        this.add.image(4070, -40, "counter");

        // hangingLight
        const hangingLight = this.add.sprite(4128, -62, "hangingLight/0001");

        const lightOffButton = this.addHitArea(4242, 184, "lightOffButtonHit");
        const lightOnButton = this.addHitArea(4242, 184, "lightOnButtonHit");

        // boots
        this.add.image(5961, 536, "boots");

        // officeDoor
        const officeDoor = this.add.sprite(7245, 76, "officeDoor/0001");

        // clothes
        this.add.image(3162, 81, "clothes");

        // phoneMc
        const phoneMc = this.add.sprite(4409, 441, "phoneMc/0001");

        // note
        this.add.image(4295, 540, "note");

        // cashRegister
        const cashRegister = this.add.sprite(4077, 331, "cashRegister/0001");

        const cashRegisterButton = this.addHitArea(4131, 441, "cashRegisterButtonHit");

        // ceiling
        this.add.image(42, -81, "ceiling");
        this.add.image(4042, -81, "ceilingPart2");

        const phoneButton = this.addHitArea(4426, 497, "phoneButtonHit");

        // vaultBack
        const vaultBack = this.add.sprite(6156, -22, "vaultBack/0001");

        // coinPile
        const coinPile = this.add.sprite(6461, 458, "coinPile/0001");
        const coinPileButton = this.addHitArea(6455, 469, "coinPileButtonHit");

        // vaultDoor
        const vaultDoor = this.add.sprite(6135, 55, "vaultDoor/0001");
        const vaultHinge = this.add.sprite(6135, 55, "vaultHinge/0001");

        // rookie
        const rookie = this.add.sprite(6135, 55, "rookie/0001");
        const rookieStartButton = this.addHitArea(6164, 361, "rookieStartButtonHit");
        const openVaultButton = this.addHitArea(6406, 175, "openVaultButtonHit");
        const rookieClosedButton = this.addHitArea(6977, 360, "rookieClosedButtonHit");
        const closedDoorButton = this.addHitArea(6383, 314, "closedDoorButtonHit");
        const rookieLockedButton = this.addHitArea(6685, 359, "rookieLockedButtonHit");
        const vaultLockButton = this.addHitArea(6390, 325, "vaultLockButtonHit");
        const rookieOpenButton = this.addHitArea(6186, 350, "rookieOpenButtonHit");
        const vaultButton = this.addHitArea(6389, 156, "vaultButtonHit");
        const vaultButton2 = this.addHitArea(6392, 160, "vaultButton2Hit");

        // townDoor
        const townDoor = this.add.sprite(3162, 94, "townDoor/0001");
        const townDoorButton = this.addHitArea(3197, 184, "townDoorButtonHit");
        const officeDoorButton = this.addHitArea(7298, 184, "officeDoorButtonHit");
        const changeRoomButton = this.addHitArea(799, 339, "changeRoomButtonHit");
        const bootsButton = this.addHitArea(5816, 181, "bootsButtonHit");

        // Creating animations starts here
        this.createAnimation("rookie/0002", 75);
        this.createAnimation("rookie/0115", 75);
        this.createAnimation("rookie/0236", 75);
        this.createAnimation("rookie/0237", 75);
        this.createAnimation("rookie/0239", 75);
        this.createAnimation("rookie/0351", 75);
        this.createSequence("speaker", 2, 37, { rewind: true });
        this.createSequence("phoneMc", 2, 55, { rewind: true });
        this.createSequence("cashRegister", 2, 22);
        this.createSequence("cashRegister", 23, 35, { rewind: true });
        this.createSequence("rookie", 4, 114);
        this.createSequence("rookie", 118, 236);
        this.createSequence("rookie", 241, 349);
        this.createSequence("coinPile", 1, 32);
        // Creating animations ends here

        rookie.labels = {
            start: 1,
            talking: 2,
            closedDoorSpeech: 115,
            closedDoor: 116,
            doorLockedSpeech1: 236,
            doorLockedSpeech2: 237,
            doorLocked: 238,
            doorLockedSpeech3: 239,
            vaultOpen: 350,
            vaultOpenTalking: 351,
            agentInside: 353,
            coinsBack: 354,
            rookieInCoins: 355
        };
        this.characters = { rookie: rookie };
        this.rookie = rookie;
        this.followFrames(rookie, vaultBack, vaultDoor, vaultHinge);
        this.showOnFrames(rookie, rookieStartButton, 1);
        this.showOnFrames(rookie, openVaultButton, 1);
        this.showOnFrames(rookie, rookieClosedButton, 116);
        this.showOnFrames(rookie, closedDoorButton, 116);
        this.showOnFrames(rookie, rookieLockedButton, 238);
        this.showOnFrames(rookie, vaultLockButton, 238);
        this.showOnFrames(rookie, rookieOpenButton, 350);
        this.showOnFrames(rookie, vaultButton, 350);
        this.showOnFrames(rookie, vaultButton2, 353, 355);
        this.showOnFrames(rookie, coinPileButton, 354, 355);
        this.showOnFrames(hangingLight, lightOffButton, 1);
        this.showOnFrames(hangingLight, lightOnButton, 2);
        this.soundOnFrames(speaker, "bump", 3, 15, 27);
        this.soundOnFrames(cashRegister, "cashRegister", 5, 25);

        // All interactive events start here
        speakerButton.on("pointerup", () => this.play(speaker, 2));
        phoneButton.on("pointerup", () => this.play(phoneMc, 2));
        cashRegisterButton.on("pointerup", () => this.pressCashRegister(cashRegister));
        lightOffButton.on("pointerup", () => this.switchLight(hangingLight, 2));
        lightOnButton.on("pointerup", () => this.switchLight(hangingLight, 1));
        coinPileButton.on("pointerover", () => {
            coinPile.visible = true;
            this.play(coinPile, 1);
        });

        rookieStartButton.on("pointerup", () => this.greetRookie());
        this.exitButton(openVaultButton, "up", () => this.greetRookie());
        rookieClosedButton.on("pointerup", () => this.talkTo("rookie", 6, -3060));
        rookieLockedButton.on("pointerup", () => this.talkTo("rookie", 8, -3060));
        rookieOpenButton.on("pointerup", () => this.talkTo("rookie", 14, -2960));
        closedDoorButton.on("pointerup", () => this.showMessage("giftShop", "message3"));
        vaultLockButton.on("pointerup", () => this.game.goToRoom("vaultlock"));
        this.exitButton(vaultButton, "up", () => this.game.goToRoom("vault"));
        this.exitButton(vaultButton2, "up", () => this.game.goToRoom("vault"));

        townDoorButton.on("pointerover", () => this.goto(townDoor, 2));
        townDoorButton.on("pointerout", () => this.goto(townDoor, 1));
        this.exitButton(townDoorButton, "up", () => this.game.goToRoom("town", -620));

        officeDoorButton.on("pointerover", () => this.goto(officeDoor, 2));
        officeDoorButton.on("pointerout", () => this.goto(officeDoor, 1));
        this.exitButton(officeDoorButton, "up", () => this.game.goToRoom("office", -1520));

        changeRoomButton.on("pointerup", () => this.showMessage("giftShop", "message1"));
        bootsButton.on("pointerup", () => this.showMessage("giftShop", "message2"));
        // All interactive events end here

        coinPile.visible = false;
    }

    enter() {
        super.enter();
        const { state } = this;
        if(state.doorOpening && !state.doorOpen) {
            this.openVault();
            return;
        }

        this.goto(this.rookie, this.startFrame());
    }

    startFrame() {
        const { state } = this;
        const frames = [
            [state.coinsDown, "rookieInCoins"],
            [state.boxBlown, "coinsBack"],
            [state.viewedVault, "agentInside"],
            [state.doorOpen, "vaultOpen"],
            [state.doorLocked, "doorLocked"],
            [state.closedDoor, "closedDoor"]
        ];

        return frames.find(([reached]) => reached)?.[1] ?? "start";
    }

    tick() {
        const frame = currentFrame(this.rookie);
        if(this.closingDoor && frame <= 43) {
            this.screen.x -= 4;
        }
    }

    greetRookie() {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        const line = this.state.metAgent ? 4 : 1;
        this.state.metAgent = true;
        this.talkTo("rookie", line, -2960);
    }

    gotoCharacter(name, frame) {
        if(frame === "closeDoor") {
            this.closeDoor();
            return;
        }

        if(frame === "openDoor") {
            this.moveDoor(118, "doorLocked", 7);
            return;
        }

        super.gotoCharacter(name, frame);
    }

    closeDoor() {
        this.closingDoor = true;
        this.moveDoor(4, "closedDoor", 5);
    }

    openVault() {
        this.moveDoor(241, "doorOpen", 9);
    }

    moveDoor(frame, stateKey, line) {
        this.game.lockControls(true);
        this.play(this.rookie, frame, () => {
            this.closingDoor = false;
            this.game.lockControls(false);
            this.state[stateKey] = true;
            this.startDialog("rookie", line);
        });
    }

    pressCashRegister(cashRegister) {
        const frame = currentFrame(cashRegister);
        if(frame === 1 || frame === 22) {
            this.play(cashRegister, frame + 1);
        }
    }

    switchLight(hangingLight, frame) {
        this.playSound("switch");
        this.goto(hangingLight, frame);
    }
}
