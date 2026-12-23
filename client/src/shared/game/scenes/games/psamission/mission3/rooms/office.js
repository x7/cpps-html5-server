import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class OfficeRoom extends MissionRoom {
    create() {
        this.width = 3580;
        this.loops = true;

        // officeBackground
        this.add.image(-4, -174, "officeBackground");
        this.add.image(3996, -174, "officeBackgroundPart2");

        // officeDisk
        const officeDisk = this.add.image(6345, 660, "officeDisk");

        // officeShelves
        this.add.image(4, 56, "officeShelves");

        // toyChest
        const toyChest = this.add.sprite(1316, 444, "toyChest/0001");

        const toyChestButton = this.addHitArea(1430, 457, "toyChestButtonHit");

        // officeDesk
        this.add.image(1666, 70, "officeDesk");

        // recycleBin
        const recycleBin = this.add.sprite(3930, 444, "recycleBin/0001");

        const recycleBinButton = this.addHitArea(3983, 505, "recycleBinButtonHit");

        // officeFurniture
        this.add.image(4154, 103, "officeFurniture");

        // guitarStrings
        const guitarStrings = this.add.sprite(6894, 332, "guitarStrings/0001");

        const guitarButton = this.addHitArea(6893, 332, "guitarButtonHit");

        // jesterHat
        const jesterHat = this.add.sprite(5942, 201, "jesterHat/0001");

        const jesterHatButton = this.addHitArea(5970, 221, "jesterHatButtonHit");

        // ceilingLight
        this.add.image(3107, -157, "ceilingLight");

        const computerButton = this.addHitArea(4234, 237, "computerButtonHit");
        const underCouchButton = this.addHitArea(5993, 655, "underCouchButtonHit");

        // giftShopDoorOver
        const giftShopDoorOver = this.add.image(3199, 316, "giftShopDoorOver");
        const giftShopDoor = this.addHitArea(3193, 191, "giftShopDoorHit");

        // doorMc
        const doorMc = this.add.sprite(2560, 133, "doorMc/0001");

        // keyMc
        const keyMc = this.add.sprite(2569, 439, "keyMc/0001");

        const roofDoorButton = this.addHitArea(2549, 175, "roofDoorButtonHit");

        // Creating animations starts here
        this.createSequence("toyChest", 2, 77, { rewind: true });
        this.createSequence("guitarStrings", 2, 15, { rewind: true });
        this.createSequence("jesterHat", 2, 12, { rewind: true });
        this.createSequence("keyMc", 2, 76);
        // Creating animations ends here

        this.soundOnFrames(guitarStrings, "guitar", 2);
        this.soundOnFrames(jesterHat, "jingle", 2);
        this.soundOnFrames(keyMc, "key", 2, 74);
        this.soundOnFrames(keyMc, "unlock", 43);

        // All interactive events start here
        this.showOnHover(giftShopDoor, giftShopDoorOver);
        toyChestButton.on("pointerdown", () => this.play(toyChest, 2));
        recycleBinButton.on("pointerup", () => this.goto(recycleBin, currentFrame(recycleBin) % 4 + 1));
        guitarButton.on("pointerover", () => this.play(guitarStrings, 2));
        jesterHatButton.on("pointerup", () => this.play(jesterHat, 2));
        computerButton.on("pointerup", () => this.game.goToRoom("computer"));
        underCouchButton.on("pointerup", () => this.game.goToRoom("undercouch"));

        roofDoorButton.on("pointerover", () => {
            if(this.state.officeDoorUnlocked) {
                this.goto(doorMc, 2);
            }
        });

        roofDoorButton.on("pointerout", () => this.goto(doorMc, 1));
        this.hoverCursor(roofDoorButton, "up");
        roofDoorButton.on("pointerup", () => this.clickRoofDoor(roofDoorButton, keyMc));

        this.exitButton(giftShopDoor, "up", () => this.game.goToRoom("giftshop", -3070));
        // All interactive events end here

        officeDisk.visible = !this.state.haveBootDisk;
    }

    clickRoofDoor(roofDoorButton, keyMc) {
        const { game, state } = this;
        if(this.holding(ITEMS.roofKey)) {
            this.unlockRoofDoor(roofDoorButton, keyMc);
            return;
        }

        if(game.heldItem >= ITEMS.wrongKey) {
            this.showMessage("giftShopOffice", "message2");
            return;
        }

        state.checkedDoor = true;
        game.shell.cursor.show("none");
        if(!state.officeDoorUnlocked) {
            this.showMessage("giftShopOffice", "message3");
            return;
        }

        game.goToRoom("rooftop");
    }

    unlockRoofDoor(roofDoorButton, keyMc) {
        if(this.state.officeDoorUnlocked) {
            this.showMessage("giftShopOffice", "message1");
            return;
        }

        this.game.heldItem = ITEMS.nothing;
        this.state.officeDoorUnlocked = true;
        roofDoorButton.visible = false;
        this.play(keyMc, 2, () => {
            this.game.heldItem = ITEMS.roofKey;
            roofDoorButton.visible = true;
        });
    }
}

export class UnderCouchRoom extends MissionRoom {
    create() {
        this.still = true;

        // undercouchBackground
        const undercouchBackground = this.add.image(-35, -15, "undercouchBackground");

        // paperClipMc
        const paperClipMc = this.add.sprite(295, 556, "paperClipMc/0001");

        // diskMc
        const diskMc = this.add.sprite(855, 558, "diskMc/0001");

        const leftExit = this.addHitArea(0, 64, "leftExitHit", false);
        const rightExit = this.addHitArea(1431, 64, "rightExitHit", false);
        const topExit = this.addHitArea(-1, -6, "topExitHit", false);

        // Setting all interactives sprites starts here
        this.makeClickable(diskMc);
        paperClipMc.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        undercouchBackground.setInteractive({ useHandCursor: true });
        undercouchBackground.on("pointerup", () => this.showMessage("underCouch", "message1"));

        paperClipMc.on("pointerup", () => {
            this.showMessage("underCouch", "message3");
            this.takeItem(ITEMS.paperClip, "havePaperClip", paperClipMc);
        });

        diskMc.on("pointerup", () => {
            this.showMessage("underCouch", "message2");
            this.takeItem(ITEMS.bootDisk, "haveBootDisk", diskMc);
        });

        this.closeUpExits([leftExit, rightExit, topExit], () => this.game.goToRoom("office", -2750));
        // All interactive events end here

        paperClipMc.visible = !this.state.havePaperClip;
        diskMc.visible = !this.state.haveBootDisk;
    }
}
