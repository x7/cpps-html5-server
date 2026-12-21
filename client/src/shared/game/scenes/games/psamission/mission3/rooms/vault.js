import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";

export class VaultLockRoom extends MissionRoom {
    create() {
        this.still = true;

        // vaultlockBackground
        this.add.image(-203, -46, "vaultlockBackground");

        // confirmMc
        const confirmMc = this.add.sprite(659, 324, "confirmMc/0001");

        // northNumber
        const northNumber = this.add.sprite(668, 94, "northNumber/0001");

        // westNumber
        const westNumber = this.add.sprite(410, 334, "westNumber/0001");

        // eastNumber
        const eastNumber = this.add.sprite(930, 334, "eastNumber/0001");

        // southNumber
        const southNumber = this.add.sprite(668, 590, "southNumber/0001");

        const leftExit = this.addHitArea(0, 64, "leftExitHit", false);
        const rightExit = this.addHitArea(1432, 64, "rightExitHit", false);
        const topExit = this.addHitArea(-1, -6, "topExitHit", false);

        // Creating animations starts here
        this.createSequence("confirmMc", 2, 7);
        this.createSequence("confirmMc", 8, 17, { rewind: true });
        // Creating animations ends here

        const dials = [northNumber, eastNumber, southNumber, westNumber];
        this.soundOnFrames(confirmMc, "wrong", 8);

        // Setting all interactives sprites starts here
        this.makeClickable(confirmMc);
        // Setting all interactives sprites ends here

        // All interactive events start here
        for(const dial of dials) {
            dial.setInteractive({ useHandCursor: true });
            dial.on("pointerup", () => this.goto(dial, currentFrame(dial) % 10 + 1));
        }

        confirmMc.on("pointerup", () => {
            const { combination } = this.state;
            if(dials.some((dial, idx) => currentFrame(dial) - 1 !== combination[idx])) {
                this.play(confirmMc, 8);
                return;
            }

            this.state.doorOpening = true;
            this.play(confirmMc, 2, () => this.game.goToRoom("giftshop", -2950));
        });

        this.closeUpExits([leftExit, rightExit, topExit], () => this.game.goToRoom("giftshop", -3060));
        // All interactive events end here
    }
}

export class VaultRoom extends MissionRoom {
    create() {
        this.still = true;

        this.anchors = {
            rookie: [
                { frame: 2, x: 454, y: 535 },
                { frame: 6, x: 440, y: 469 },
                { frame: 7, x: 516, y: 549 },
                { frame: 8, x: 428, y: 469 },
                { frame: 9, x: 452, y: 495 },
                { frame: 107, x: 638, y: 580 }
            ]
        };

        // vaultBackground
        this.add.image(-18, -8, "vaultBackground");

        const leftBoxesButton = this.addHitArea(120, 140, "leftBoxesButtonHit");
        const rightBoxesButton = this.addHitArea(1045, 142, "rightBoxesButtonHit");
        const coinTrayButton = this.addHitArea(795, 491, "coinTrayButtonHit");
        const bookButton = this.addHitArea(635, 510, "bookButtonHit");

        // coins
        this.coins = this.add.sprite(313, 11, "coins/0001/0001");

        // rookie
        const rookie = this.add.sprite(-136, 375, "rookie/0001");
        const rookieButton = this.addHitArea(304, 426, "rookieButtonHit");
        const rookieButton2 = this.addHitArea(454, 44, "rookieButton2Hit");
        const buriedRookieButton = this.addHitArea(518, 458, "buriedRookieButtonHit");

        // vaultDoorway
        this.add.image(-140, -168, "vaultDoorway");
        const leftExit = this.addHitArea(0, 65, "leftExitHit", false);
        const rightExit = this.addHitArea(1411, 65, "rightExitHit", false);
        const topExit = this.addHitArea(-1, -5, "topExitHit", false);

        // Creating animations starts here
        this.createAnimation("rookie/0002", 75);
        this.createAnimation("rookie/0006", 75);
        this.createAnimation("rookie/0007", 75);
        this.createAnimation("rookie/0008", 75);
        this.createAnimation("rookie/0012", 75);
        this.createAnimation("rookie/0107", 75);
        this.createAnimation("rookie/0108", 75);
        this.createSequence("rookie", 3, 6);
        this.createSequence("rookie", 9, 12);
        this.createSequence("rookie", 13, 15);
        this.createSequence("rookie", 17, 105);
        this.createSequence("rookie", 108, 138);
        this.createAnimation("coins/0001", 43, 0);
        this.createAnimation("coins/0002", 43, 0);
        this.createAnimation("coins/0003", 43, 0);
        // Creating animations ends here

        rookie.labels = {
            start: 1,
            startTalking: 2,
            discover: 3,
            discoverSpeech1: 6,
            discoverSpeech2: 7,
            discoverSpeech3: 8,
            discoverSalute: 9,
            discoveEnd: 13,
            coins: 16,
            inCoinsDefault: 106,
            inCoinsTalking: 107,
            inCoinsSalute: 108,
            final: 138
        };
        this.characters = { rookie: rookie };
        this.rookie = rookie;
        this.showOnFrames(rookie, rookieButton, 1);
        this.showOnFrames(rookie, rookieButton2, 1);
        this.showOnFrames(rookie, buriedRookieButton, 106, 138);
        this.soundOnFrames(rookie, "coinsFalling", 81);
        this.soundOnFrames(rookie, "coinsLanding", 85);

        // Setting all interactives sprites starts here
        this.makeClickable(this.coins);
        // Setting all interactives sprites ends here

        // All interactive events start here
        rookieButton.on("pointerup", () => this.lookUp());
        rookieButton2.on("pointerup", () => this.lookUp());
        buriedRookieButton.on("pointerup", () => this.startDialog("rookie", 16));
        this.coins.on("pointerup", () => this.digOut());

        leftBoxesButton.on("pointerup", () => this.showMessage("vault", "message1"));
        rightBoxesButton.on("pointerup", () => this.showMessage("vault", "message1"));
        coinTrayButton.on("pointerup", () => this.showMessage("vault", "message2"));
        bookButton.on("pointerup", () => this.showMessage("vault", "message3"));

        this.closeUpExits([leftExit, rightExit, topExit], () => this.game.goToRoom("giftshop", -2950));
        // All interactive events end here

        this.showStart();
    }

    enter() {
        super.enter();
        this.game.fixedRoom = true;
        this.game.scrollable = false;
        this.state.viewedVault = true;
    }

    showStart() {
        const { coinsDown, boxBlown } = this.state;
        this.goto(this.coins, boxBlown ? 3 : 1);
        if(coinsDown) {
            this.goto(this.rookie, "inCoinsDefault");
            return;
        }

        this.goto(this.rookie, boxBlown ? "coins" : "start");
    }

    lookUp() {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        if(this.state.foundCoins) {
            this.startDialog("rookie", 15);
            return;
        }

        this.state.foundCoins = true;
        this.play(this.rookie, "discover", () => this.startDialog("rookie", 10));
    }

    digOut() {
        if(currentFrame(this.rookie) !== this.rookie.labels.coins) {
            return;
        }

        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        this.game.lockControls(true);
        this.play(this.rookie, 17, () => {
            this.state.coinsDown = true;
            this.startDialog("rookie", 13);
        });
    }

    gotoCharacter(name, frame) {
        if(frame === "discoverSpeech2") {
            this.goto(this.coins, 2);
        }

        if(frame === "discoverSalute") {
            this.play(this.rookie, frame);
            return;
        }

        if(frame === "discoveEnd") {
            this.play(this.rookie, frame, () => this.getMessage());
            return;
        }

        if(frame === "inCoinsSalute") {
            this.play(this.rookie, frame, () => this.goto(this.rookie, "inCoinsDefault"));
            return;
        }

        super.gotoCharacter(name, frame);
    }

    getMessage() {
        this.state.gotMessage = true;
        this.goto(this.rookie, "start");
        this.goto(this.coins, 1);
        this.game.ringPhone("gPhone", 1);
    }
}
