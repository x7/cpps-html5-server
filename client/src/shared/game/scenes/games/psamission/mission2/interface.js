import { MissionInventory } from "../missionInventory.js";
import { currentFrame, MissionLayer } from "../missionLayer.js";
import { MissionMap } from "../missionMap.js";
import { MissionQuestions } from "../missionQuestions.js";
import { ITEMS } from "./items.js";

export class Mission2Map extends MissionMap {
    createPlaces() {
        this.addPlace("mountainButton", [408, 108], [399, 97], () => this.game.goToRoom("mountain", -360, -60));
        this.addPlace("sportShopButton", [430, 213], [417, 201], () => this.game.goToRoom("sportshop", -320));
        this.addPlace("closeButton", [1237, 70], [1241, 73], () => this.close());
    }
}

export class Mission2Inventory extends MissionInventory {
    placedItem(item) {
        if(item === ITEMS.survivalGuide) {
            this.game.shell.guide.setVisible(true);
        }

        if(item === ITEMS.berry) {
            this.game.state.berryNum += 1;
        }
    }

    usePhone() {
        if(this.game.state.brokenSpyPhone) {
            this.game.showMessage("inventory", "message8");
            return;
        }

        super.usePhone();
    }

    useItem(slot, slotItem) {
        if(slotItem === ITEMS.goggles) {
            this.game.showMessage("inventory", "message4");
            return;
        }

        if(this.isPair(slotItem, ITEMS.ski, ITEMS.string)) {
            this.makeItem(slot, ITEMS.fishingRod, "message6");
            return;
        }

        if(this.isPair(slotItem, ITEMS.berry, ITEMS.fishingRod)) {
            this.makeItem(slot, ITEMS.baitedRod, "message7");
            return;
        }

        if(this.game.heldItem === ITEMS.berry && (slotItem === ITEMS.berry || slotItem === ITEMS.twoBerries)) {
            this.addBerry(slot, slotItem);
            return;
        }

        super.useItem(slot, slotItem);
    }

    addBerry(slot, slotItem) {
        this.game.heldItem = ITEMS.nothing;
        this.game.state.berryNum += 1;
        this.goto(slot, slotItem === ITEMS.berry ? ITEMS.twoBerries : ITEMS.threeBerries);
    }

    takeOut(slot, item) {
        if(item === ITEMS.twoBerries || item === ITEMS.threeBerries) {
            this.takeBerry(slot, item);
            return;
        }

        if(item === ITEMS.survivalGuide) {
            this.game.shell.guide.setVisible(false);
        }

        if(item === ITEMS.berry) {
            this.game.state.berryNum -= 1;
        }

        super.takeOut(slot, item);
    }

    takeBerry(slot, item) {
        this.game.state.berryNum -= 1;
        this.swapWithSlot(slot, ITEMS.berry, item === ITEMS.threeBerries ? ITEMS.twoBerries : ITEMS.berry);
        this.playSound("getobject");
    }
}

export class Mission2Questions extends MissionQuestions {
    createPages() {
        return {
            answer: this.createPage(() => this.createRiddlePage()),
            testSled: this.createPage(() => this.createSledPage())
        };
    }

    createRiddlePage() {
        this.createButton("questionButton", [23, 79], [22, 78], () => this.repeatRiddle());
        this.label(32, 85, "No, can you give me the riddle again?");

        // riddleFieldLabel
        this.addText(30, -38, "The word:", { font: "BurbankSmallBlack", size: 40, color: "#ffffff", align: "right", width: 830 });
        this.createAnswerBox(872, -42, 458, 58, 40);

        this.createButton("questionButton", [23, 20], [22, 19], () => this.answerRiddle());
        this.label(32, 27, "This is the word!");
    }

    createSledPage() {
        this.createButton("questionButton", [23, -37], [22, -38], () => this.testSled(), "pointerdown");
        this.label(32, -28, "Yes, I want to test G's sled now.");

        this.createButton("questionButton", [23, 21], [22, 20], () => this.testLater(), "pointerdown");
        this.label(32, 30, "No, I will test G's sled later.");
    }

    repeatRiddle() {
        this.close();
        this.game.lockControls(false);
        this.game.talk.startDialog("g", 11);
    }

    answerRiddle() {
        this.close();
        this.game.talk.startDialog("g", this.answerField.text === "mogul" ? 5 : 4);
    }

    testSled() {
        const shell = this.game.shell;
        this.game.heldItem = ITEMS.nothing;
        shell.cursor.show("none");
        shell.showControls(false);
        shell.map.setVisible(false);
        shell.spyPhone.close();
        this.close();
        this.game.goToRoom("minigame");
    }

    testLater() {
        this.game.heldItem = ITEMS.sled;
        this.close();
        this.game.lockControls(false);
        this.game.vertscrollable = true;
    }
}

export class Mission2Guide extends MissionLayer {
    create() {
        // blocker
        const blocker = this.add.image(0, 0, "guideBlocker");
        blocker.setInteractive();

        // guide
        this.guide = this.add.sprite(0, 0, "guide/0001");
        this.makeClickable(this.guide);

        const coverButton = this.addHoverButton("coverButton", [963, 612], [941, 613]);
        this.closeButton = this.addHoverButton("closeButton", [1010, 59]);
        const prevButton = this.addHoverButton("prevButton", [194, 604], [196, 606]);
        const nextButton = this.addHoverButton("nextButton", [1229, 604], [1207, 606]);
        const backButton = this.addHoverButton("backButton", [512, 612], [513, 613]);

        this.showOnFrames(this.guide, blocker, 3, 8);
        this.showOnFrames(this.guide, coverButton, 3);
        this.showOnFrames(this.guide, this.closeButton, 3, 8);
        this.showOnFrames(this.guide, prevButton, 4, 7);
        this.showOnFrames(this.guide, nextButton, 4, 7);
        this.showOnFrames(this.guide, backButton, 8);
        this.onFrame(this.guide, 2, () => this.game.lockControls(false));
        this.onFrame(this.guide, 3, () => this.game.lockControls(true));

        // All interactive events start here
        this.guide.on("pointerup", () => this.openBook());

        this.hoverCursor(coverButton);
        coverButton.on("pointerup", () => {
            this.turnPage(1);
            this.game.shell.cursor.show("none");
        });

        this.hoverCursor(this.closeButton);
        this.closeButton.on("pointerup", () => {
            this.showPage(2);
            this.game.shell.cursor.show("none");
        });

        prevButton.on("pointerup", () => this.turnPage(-1));
        nextButton.on("pointerup", () => this.turnPage(1));
        backButton.on("pointerup", () => this.turnPage(-1));
        // All interactive events end here

        this.container.visible = false;
    }

    hoverCursor(button) {
        button.on("pointerover", () => this.game.shell.cursor.show("hand"));
        button.on("pointerout", () => this.game.shell.cursor.show("none"));
    }

    showPage(page) {
        this.goto(this.guide, page);
        if(page === 3) {
            this.placeCloseButton(1010, 59, 0xdca985);
            return;
        }

        if(page === 8) {
            this.placeCloseButton(1016, 66, 0xdca985);
            return;
        }

        this.placeCloseButton(1275, 77, 0xffffff);
    }

    placeCloseButton(x, y, tint) {
        for(const image of [this.closeButton, ...this.closeButton.hoverImages]) {
            image.setPosition(x, y);
            image.setTint(tint);
        }
    }

    openBook() {
        const game = this.game;
        if(currentFrame(this.guide) > 2) {
            return;
        }

        if(game.heldItem !== ITEMS.nothing) {
            game.showMessage("misc", "message9");
            return;
        }

        this.showPage(3);
        this.playSound("map");
    }

    turnPage(step) {
        this.showPage(currentFrame(this.guide) + step);
        this.playSound("paper");
    }

    setVisible(visible) {
        this.container.visible = visible;
    }
}

export class Mission2ShellLayer extends MissionLayer {
    create() {
        // puffle
        this.puffle = this.add.sprite(-196, -146, "puffle/0001");
        this.puffle.labels = { stay: 1, hopLeft: 2, hopRight: 3, fedPuffle: 4 };

        // eyelids
        this.eyelids = [
            this.scene.add.rectangle(0, 0, 1520, 668, 0x000000),
            this.scene.add.rectangle(0, 960, 1520, 292, 0x000000)
        ];
        this.eyelids.forEach((eyelid, idx) => {
            this.place(eyelid);
            eyelid.setOrigin(0, idx);
            eyelid.scaleY = 0;
        });

        // Creating animations starts here
        this.createAnimation("puffle/0001", 70);
        this.createAnimation("puffle/0002", 8);
        this.createAnimation("puffle/0003", 8);
        this.createAnimation("puffle/0004", 260);
        // Creating animations ends here

        this.onLoopFrame(this.puffle, 4, 1, () => this.game.lockControls(true));
        this.onLoopFrame(this.puffle, 4, 2, () => this.playSound("pop"));
        this.onLoopFrame(this.puffle, 4, 9, () => this.playSound("snd112"));
        this.onLoopFrame(this.puffle, 4, 41, () => this.playSound("gulp"));
        this.onLoopFrame(this.puffle, 4, 118, () => this.playSound("snd128"));
        this.onLoopFrame(this.puffle, 4, 123, () => this.playSound("snd131"));
        this.onLoopFrame(this.puffle, 4, 183, () => this.playSound("snd131"));
        this.onLoopFrame(this.puffle, 4, 241, () => this.playSound("snd154"));
        this.onLoopFrame(this.puffle, 4, 260, () => this.breathedFire());

        this.makeClickable(this.puffle);
        this.puffle.on("pointerup", () => this.feedPuffle());

        this.goto(this.puffle, "stay");
        this.puffle.visible = false;
        this.lastScreenX = null;
    }

    setPuffleX(x) {
        this.puffle.x = x - 956;
    }

    movePuffle(step) {
        this.puffle.x += step;
    }

    showPuffle(visible) {
        this.puffle.visible = visible;
    }

    startSleep() {
        this.game.lockControls(true);
        this.scene.tweens.chain({
            targets: this.eyelids,
            tweens: [
                { scaleY: 0.6, duration: 1750, delay: 1250, ease: "Sine.easeOut" },
                { scaleY: 0.33, duration: 500 },
                { scaleY: 0.8, duration: 1000, delay: 250 },
                { scaleY: 0.63, duration: 500 },
                { scaleY: 1, duration: 1500, completeDelay: 3375 }
            ],
            onComplete: () => this.wakeUp()
        });
    }

    feedPuffle() {
        const game = this.game;
        if(game.heldItem === ITEMS.berry) {
            game.heldItem = ITEMS.nothing;
            this.goto(this.puffle, "fedPuffle");

            return;
        }

        const messages = { [ITEMS.nothing]: "message5", [ITEMS.fish]: "message3" };
        game.showMessage("puffles", messages[game.heldItem] ?? "message4");
    }

    breathedFire() {
        this.game.lockControls(false);
        if(this.game.curLocation === "cave") {
            this.game.room.puffleBreathedFire();
        }

        this.goto(this.puffle, "stay");
    }

    wakeUp() {
        this.game.showMessage("cave", "message22");
        this.showPuffle(false);
        this.game.state.gotPuffle = false;
        this.game.room.showMorning();
        this.scene.tweens.add({
            targets: this.eyelids,
            scaleY: 0,
            duration: 2250,
            ease: "Sine.easeInOut",
            onComplete: () => this.game.lockControls(false)
        });
    }

    tick() {
        const screenX = this.game.shell.screen.x;
        const lastScreenX = this.lastScreenX ?? screenX;
        if(currentFrame(this.puffle) === 4) {
            return;
        }

        this.lastScreenX = screenX;
        if(screenX === lastScreenX) {
            this.hop("stay");
            return;
        }

        this.hop(lastScreenX < screenX ? "hopLeft" : "hopRight");
    }

    hop(label) {
        if(currentFrame(this.puffle) !== this.puffle.labels[label]) {
            this.goto(this.puffle, label);
        }
    }
}
