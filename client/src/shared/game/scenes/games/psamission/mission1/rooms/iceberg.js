import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class IcebergRoom extends MissionRoom {
    create() {
        this.anchors = {
            penguins: [
                { frame: 1, x: 539, y: 267 },
                { frame: 2, x: 559, y: 271 }
            ],
            savedPenguins: [
                { frame: 1, x: 991, y: 338 },
                { frame: 3, x: 1077, y: 390 },
                { frame: 4, x: 800, y: 373 },
                { frame: 5, x: 1070, y: 427 },
                { frame: 6, x: 973, y: 380 }
            ],
            lone: [
                { frame: 1, x: 458, y: 465 }
            ]
        };

        // icebergBackground
        this.add.image(-444, -5, "icebergBackground");

        // blueflag
        const blueflag = this.addLoop(1082, 250, "blueflag", 16);

        // savedIceberg
        const savedIceberg = this.add.image(1196, 234, "savedIceberg");

        // penguins
        const penguins = this.add.sprite(450, 206, "penguins/0001");
        penguins.labels = { start: 1, talking: 2 };
        const penguinsButton = this.addHitArea(417, 181, "penguinsButtonHit");

        // brokenIceberg
        const brokenIceberg = this.add.image(450, 249, "brokenIceberg");
        brokenIceberg.visible = false;

        // savedPenguins
        const savedPenguins = this.add.sprite(753, 295, "savedPenguins/0001");
        savedPenguins.labels = { start: 1, thanking: 2, hungry: 3, chatting: 4, impressed: 5, enjoyingView: 6 };
        savedPenguins.visible = false;
        const savedPenguinsButton = this.addHitArea(723, 289, "savedPenguinsButtonHit");
        savedPenguinsButton.visible = false;

        // lone
        const lone = this.add.sprite(396, 390, "lone/0001");
        lone.labels = { start: 1, talking: 2 };
        lone.visible = false;
        const loneButton = this.addHitArea(378, 375, "loneButtonHit");
        loneButton.visible = false;

        const flagButton = this.addHitArea(1089, 253, "flagButtonHit");

        // Creating animations starts here

        this.createAnimation("penguins/0001", 480);
        this.createAnimation("penguins/0002", 480);
        this.createAnimation("savedPenguins/0001", 480);
        this.createAnimation("savedPenguins/0002", 480);
        this.createAnimation("savedPenguins/0003", 480);
        this.createAnimation("savedPenguins/0004", 480);
        this.createAnimation("savedPenguins/0005", 480);
        this.createAnimation("savedPenguins/0006", 480);
        // Creating animations ends here

        penguins.play("iceberg/penguins/0001");
        savedPenguins.play("iceberg/savedPenguins/0001");

        this.characters.penguins = penguins;
        this.characters.lone = lone;
        this.strandedObjects = [penguins, penguinsButton, flagButton];
        this.savedObjects = [brokenIceberg, savedPenguins, savedPenguinsButton, lone, loneButton];

        // All interactive events start here
        penguinsButton.on("pointerup", () => this.helpPenguins());

        flagButton.on("pointerup", () => {
            if(this.holding(ITEMS.spyPhone)) {
                this.showMessage("iceberg", "message2");
                return;
            }

            if(this.emptyHanded) {
                this.showMessage("iceberg", "message3");
            }
        });

        savedPenguinsButton.on("pointerup", () => this.startDialog("penguins", Math.floor(Math.random() * 5 + 3)));
        loneButton.on("pointerup", () => this.startDialog("lone", 1));
        // All interactive events end here
    }

    enter() {
        this.playSound("flagflap");
        if(this.state.spySavedPenguins) {
            this.showSaved();
            this.game.putItemInInventory(ITEMS.lifeShooter);
        }

        this.game.fixedRoom = true;
        this.game.scrollable = false;
        this.game.invOn = true;
        if(!this.state.spySavedPenguins && this.state.startGame) {
            this.game.swapItem(ITEMS.nothing, ITEMS.lifeShooter);
        }

        this.state.startGame = false;
    }

    showSaved() {
        this.showObjects(this.strandedObjects, false);
        this.showObjects(this.savedObjects, true);
        this.characters.penguins = this.savedObjects[1];
        this.anchors.penguins = this.anchors.savedPenguins;
    }

    helpPenguins() {
        if(this.holding(ITEMS.lifeShooter)) {
            this.game.swapItem(ITEMS.lifeShooter, ITEMS.nothing);
            this.state.startGame = true;
            this.game.goToRoom("minigame");

            return;
        }

        if(this.holding(ITEMS.grapplingHook)) {
            this.showMessage("iceberg", "message1");
            return;
        }

        this.startDialog("penguins", 1);
    }
}
