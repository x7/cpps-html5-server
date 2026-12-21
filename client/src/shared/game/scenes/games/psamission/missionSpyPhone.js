import { COMMON_ITEMS } from "./missionItems.js";
import { MissionLayer } from "./missionLayer.js";

export class MissionSpyPhone extends MissionLayer {
    create() {
        // phoneOutline
        this.add.image(139, 183, "phoneOutline");

        // dragBackground
        const dragBackground = this.add.image(167, 190, "dragBackground/0001");

        // dragButton
        const dragButton = this.add.image(167, 190, "dragButton");
        dragButton.alpha = 0.001;

        // wheel
        this.wheel = this.add.sprite(100, 336, "wheel/0001");
        this.wheel.labels = { down: 2, up: 6 };
        const wheelUpButton = this.addHitArea(131, 349, "wheelUpButtonHit");
        const wheelDownButton = this.addHitArea(131, 435, "wheelDownButtonHit");

        // gadget
        this.gadget = this.add.sprite(179, 324, "gadget/0001");
        const gadgetOpenButton = this.addHitArea(288, 292, "gadgetOpenButtonHit");
        const gadgetCloseButton = this.addHitArea(288, 292, "gadgetCloseButtonHit");
        const wrenchButton = this.addHitArea(554, 404, "wrenchButtonHit");
        const combButton = this.addHitArea(487, 329, "combButtonHit");
        const scissorsButton = this.addHitArea(500, 581, "scissorsButtonHit");

        // screen
        this.add.image(188, 361, "screen");

        // messageTxt
        this.messageTxt = this.addText(197, 380, "", { font: "cplcd", size: 23, align: "center", width: 210 });

        // phoneBody
        this.add.image(166, 188, "phoneBody");

        // light
        this.add.image(341, 304, "light");
        this.addLoop(341, 304, "lightBlink", 648);
        this.addLoop(341, 304, "lightFlash", 648);

        const screenButton = this.addHitArea(194, 370, "screenButtonHit");
        const closeButton = this.addButton("closeButton", [379, 309], [379, 309], [376, 306], [383, 313]);
        const teleportButton = this.addButton("teleportButton", [203, 455]);

        // closeIcon
        this.add.image(395, 325, "closeIcon");
        const hqButton = this.addButton("hqButton", [203, 543]);

        // buttonLabels
        this.add.image(258, 311, "buttonLabels");

        // Creating animations starts here
        this.createSequence("wheel", 2, 5);
        this.createSequence("wheel", 6, 9);
        this.createSequence("gadget", 2, 42);
        this.createSequence("gadget", 43, 50);
        // Creating animations ends here

        this.showOnFrames(this.wheel, wheelUpButton, 1);
        this.showOnFrames(this.wheel, wheelDownButton, 1);
        this.showOnFrames(this.gadget, gadgetOpenButton, 1);
        for(const button of [gadgetCloseButton, wrenchButton, combButton, scissorsButton]) {
            this.showOnFrames(this.gadget, button, 42);
        }

        this.onFrame(this.gadget, 2, () => this.playSound("whooshDown", 1, 80));
        this.onFrame(this.gadget, 44, () => this.playSound("whooshDown", 1, 80));
        this.soundOnFrames(this.gadget, "gadgetclick", 9, 20, 31);

        // Setting all interactives sprites starts here
        dragButton.setInteractive({ pixelPerfect: true, useHandCursor: true, draggable: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        dragButton.on("drag", (pointer, dragX, dragY) => {
            dragButton.setPosition(dragX, dragY);
            dragBackground.setPosition(dragX, dragY);
        });

        wheelUpButton.on("pointerup", () => this.turnWheel("up", 1));
        wheelDownButton.on("pointerup", () => this.turnWheel("down", -1));
        gadgetOpenButton.on("pointerup", () => this.play(this.gadget, 2));
        gadgetCloseButton.on("pointerup", () => {
            this.play(this.gadget, 43, () => this.goto(this.gadget, 1));
        });

        wrenchButton.on("pointerup", () => this.takeGadget(COMMON_ITEMS.wrench));
        combButton.on("pointerup", () => this.takeGadget(COMMON_ITEMS.comb));
        scissorsButton.on("pointerup", () => this.takeGadget(COMMON_ITEMS.scissors));
        screenButton.on("pointerup", () => this.game.changeRoomChoice(1));

        closeButton.on("pointerup", () => {
            this.game.roomChoice = 0;
            this.playSound("placeobject");
            this.close();
        });

        teleportButton.on("pointerup", () => this.game.joinSpyPhoneRoom());
        hqButton.on("pointerup", () => this.game.goToHQ());
        // All interactive events end here

        this.container.visible = false;
    }

    turnWheel(direction, step) {
        this.play(this.wheel, direction, () => this.goto(this.wheel, 1));
        this.game.changeRoomChoice(step);
    }

    takeGadget(item) {
        if(!this.game.emptyHanded) {
            this.game.showMessage("misc", "message5");
            return;
        }

        this.game.heldItem = item;
        this.close();
    }

    open() {
        if(this.container.visible) {
            return;
        }

        this.goto(this.wheel, 1);
        this.goto(this.gadget, 1);
        this.game.changeRoomChoice(0);
        this.container.visible = true;
    }

    close() {
        this.container.visible = false;
    }

    showRoomName(name) {
        this.messageTxt.setText(name);
    }
}
