import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class SportShopRoom extends MissionRoom {
    create() {
        this.width = 1374;
        this.anchors = {
            g: [
                { frame: 2, x: 1212, y: 336 },
                { frame: 4, x: 1194, y: 376 },
                { frame: 7, x: 1208, y: 344 },
                { frame: 54, x: 1650, y: 356 }
            ]
        };

        // sportshopBackground
        this.add.image(0, -172, "sportshopBackground");

        // cupboard
        const cupboard = this.add.image(1683, 129, "cupboard");

        // openCupboard
        const openCupboard = this.add.image(1547, 112, "openCupboard");
        openCupboard.visible = false;

        // sportshopLayer12
        this.add.image(1683, 134, "sportshopLayer12");

        const doorBtn = this.addHitArea(-5, 117, "doorBtnHit");
        const cupboardButton = this.addHitArea(1666, 58, "cupboardButtonHit");

        // lpshooterMc
        const lpshooterMc = this.add.sprite(1842, 443, "lpshooterMc/0001");
        lpshooterMc.visible = false;
        const lpshooterButton = this.addHitArea(1845, 444, "lpshooterButtonHit");
        lpshooterButton.visible = false;

        const hatButton = this.addHitArea(2355, 125, "hatButtonHit");

        // graphookMc
        const graphookMc = this.add.sprite(1935, 250, "graphookMc/0001");
        graphookMc.visible = false;
        const graphookButton = this.addHitArea(1930, 246, "graphookButtonHit");
        graphookButton.visible = false;

        // g
        const g = this.add.sprite(729, 250, "g/0001");
        g.labels = { none: 1, start1: 1, default1: 2, talking: 3, whispering: 4, question: 5, default2: 6, introducing: 7, walktocabinet: 8, walk: 9, showingGadgets: 54, start2: 55 };
        const gButton = this.addHitArea(1037, 240, "gButtonHit");
        const gGadgetsButton = this.addHitArea(1466, 248, "gGadgetsButtonHit");

        // Creating animations starts here
        this.createSequence("g", 9, 53);
        // Creating animations ends here

        this.characters.g = g;
        this.lpshooter = [lpshooterMc, lpshooterButton];
        this.graphook = [graphookMc, graphookButton];
        this.closedCabinet = [cupboard, cupboardButton, hatButton];
        this.openedCabinet = [openCupboard, lpshooterMc, lpshooterButton, graphookMc, graphookButton];
        this.showOnFrames(g, gButton, 1);
        this.showOnFrames(g, gGadgetsButton, 55);

        this.onFrame(g, 4, () => {
            this.state.gAwareOfSpy = true;
        });
        this.onFrame(g, 5, () => {
            this.game.shell.questions.open("answer");
            this.game.lockControls(true);
        });
        this.onFrame(g, 7, () => this.startDialog("g", 5));
        this.onFrame(g, 8, () => {
            this.play(g, "walk");
            this.scrollTo(-470);
            this.game.lockControls(true);
        });
        this.onFrame(g, 53, () => {
            this.openCabinet();
            this.startDialog("g", 6);
        });
        this.onFrame(g, 55, () => {
            this.game.mapOn = true;
            this.game.talk.havingConv = false;
        });

        // All interactive events start here
        doorBtn.on("pointerup", () => this.game.shell.map.open());
        cupboardButton.on("pointerup", () => this.showMessage("sportShop", "message4"));
        hatButton.on("pointerup", () => this.showMessage("sportShop", "message3"));

        gButton.on("pointerup", () => {
            this.startDialog("g", this.state.gAwareOfSpy ? 2 : 1);
            this.scrollTo(-100);
        });

        gGadgetsButton.on("pointerup", () => {
            this.startDialog("g", 6);
            this.scrollTo(-470);
        });

        lpshooterButton.on("pointerup", () => this.takeGadget(ITEMS.lifeShooter, "spyGotLPShooter", this.lpshooter, "message2"));

        graphookButton.on("pointerup", () => {
            if(this.emptyHanded) {
                this.takeGadget(ITEMS.grapplingHook, "spyGotGraphook", this.graphook, "message1");
            }
        });
        // All interactive events end here
    }

    enter() {
        if(this.state.spyCanGetGadgets) {
            this.scrollTo(-500);
            this.goto(this.characters.g, "start2");
            this.openCabinet();
        }

        super.enter();
    }

    openCabinet() {
        this.showObjects(this.closedCabinet, false);
        this.showObjects(this.openedCabinet, true);
        this.showObjects(this.lpshooter, !this.state.spyGotLPShooter);
        this.showObjects(this.graphook, !this.state.spyGotGraphook);
    }

    takeGadget(item, stateKey, objects, messageKey) {
        this.takeItem(item, stateKey, ...objects);
        this.showMessage("sportShop", messageKey);
        this.playSound("getobject");
    }
}
