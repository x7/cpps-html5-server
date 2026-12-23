import { frameNumber, MissionLayer } from "./missionLayer.js";
import { MissionLoading } from "./missionLoading.js";
import { MissionMessageBox, MissionSpeech } from "./missionSpeech.js";
import { MissionSpyPhone } from "./missionSpyPhone.js";

const CURSORS = { none: 1, hand: 2, up: 3, left: 4, right: 5, downLeft: 6, downRight: 7, down: 8 };

export class MissionShell extends MissionLayer {
    constructor(scene) {
        super(scene, "shell", scene.add.container(0, 0));
    }

    create() {
        const mission = this.game.mission;

        // stageBack
        const stageBack = this.add.image(0, -5, "stageBack");
        stageBack.setScale(25.33, 15.48);

        this.briefing = new MissionBriefing(this.scene, "briefing", this.addContainer(0, 0));
        this.screen = this.addContainer(0, 0);
        this.lights = this.createPart(mission.Lights, "shell", this.container);
        this.missionLayer = this.createPart(mission.ShellLayer, "shell", this.container);
        this.loading = this.createPart(MissionLoading, "loading", this.container);

        // frameBottom
        this.add.image(0, -1, "frameBottom");

        this.blocker = this.addBlocker(0, 0, "blockerButton");
        this.blocker.visible = false;
        this.createArrows();

        this.controls = this.addContainer(0, 0);
        this.controls.visible = false;
        this.questions = this.createPart(mission.Questions, "shell", this.addContainer(84, 724, this.controls));
        this.messageBox = this.createPart(MissionMessageBox, "shell", this.addContainer(418, 737, this.controls));
        this.map = this.createPart(mission.Map, "map", this.controls);
        this.spyPhone = this.createPart(MissionSpyPhone, "spyphone", this.controls);
        this.codeBox = this.createPart(MissionCodeBox, "spycode", this.controls);
        this.inventory = this.createPart(mission.Inventory, "items", this.controls);
        this.guide = this.createPart(mission.Guide, "survivalguide", this.controls);

        this.speech = this.createPart(MissionSpeech, "shell", this.container);
        this.phoneMessage = this.createPart(mission.PhoneMessage, "shell", this.container);
        this.createHelp();
        this.createClose();

        // frameTop
        this.add.image(-20, -20, "frameTop");

        this.loading.createProgress(this.container);
        this.cursor = new MissionCursor(this);
    }

    createPart(Part, key, parent) {
        if(Part == null) {
            return null;
        }

        const part = new Part(this.scene, key, this.addContainer(0, 0, parent));
        part.create();

        return part;
    }

    showMissionLayer(visible) {
        this.missionLayer?.container.setVisible(visible);
    }

    createArrows() {
        this.vtarrows = this.addContainer(760, 450);
        this.target = this.vtarrows;

        // vtarrows
        this.add.image(-80, -438, "vtarrows/0001");
        const upArrow = this.addButton("upArrow", [-80, -438], [-83, -441], [-78, -435]);
        const downArrow = this.addButton("downArrow", [-79, 370], [-82, 367], [-80, 373]);

        this.hzarrows = this.addContainer(760, 480);
        this.target = this.hzarrows;

        // hzarrows
        this.add.image(-742, -80, "hzarrows/0001");
        const leftArrow = this.addButton("leftArrow", [-742, -79], [-745, -82], [-739, -80]);
        const rightArrow = this.addButton("rightArrow", [665, -80], [662, -83], [668, -78]);

        this.target = null;
        this.hzarrows.visible = false;
        this.vtarrows.visible = false;

        this.bindArrow(upArrow, "upscroll");
        this.bindArrow(downArrow, "downscroll");
        this.bindArrow(leftArrow, "leftscroll");
        this.bindArrow(rightArrow, "rightscroll");
        for(const event of ["pointerup", "pointerupoutside", "gameout"]) {
            this.scene.input.on(event, () => this.game.stopScrolling());
        }
    }

    bindArrow(arrow, flag) {
        arrow.on("pointerover", () => this.cursor.show("none"));
        arrow.on("pointerout", () => this.game.stopScrolling());
        arrow.on("pointerdown", () => {
            this.game[flag] = true;
        });
    }

    createHelp() {
        const help = this.addContainer(1405, 42);
        this.target = help;
        const helpButton = this.addButton("helpButton", [-29, -29], [-29, -29], [-30, -31]);

        const helpPage = this.addContainer(0, 0, help);
        helpPage.visible = false;
        this.target = helpPage;
        this.addBlocker(-1405, -42, "helpBlocker");

        // helpPanel
        this.add.image(-1164, 96, "helpPanel");

        // helpTitle
        this.addText(-1130, 126, "HELP", { font: "BurbankBigWideBold", size: 48, color: "#1e2526", align: "center", width: 966 });

        // helpBody
        this.addText(-1130, 192, this.game.mission.text.help, { font: "BurbankSmallBlack", size: 31, color: "#1e2526", width: 978, wrap: true, lineSpacing: 4 });

        // bighelp
        const bighelp = this.add.image(-1169, 93, "bighelpHit");
        bighelp.alpha = 0.001;
        bighelp.setInteractive({ useHandCursor: true });

        // backText
        const backText = this.addText(-561, 680, "BACK", { font: "BurbankSmallBlack", size: 40, color: "#425357", align: "right", width: 401 });
        backText.setInteractive({ useHandCursor: true });
        this.target = null;

        // All interactive events start here
        this.lockConvOnHover(helpButton);
        helpButton.on("pointerup", () => {
            this.cursor.show("none");
            this.game.talk.lockConv = true;
            helpPage.visible = true;
        });

        bighelp.on("pointerup", () => this.closeHelp(helpPage));
        backText.on("pointerover", () => backText.setColor("#20282a"));
        backText.on("pointerout", () => backText.setColor("#425357"));
        backText.on("pointerup", () => this.closeHelp(helpPage));
        // All interactive events end here
    }

    lockConvOnHover(button) {
        button.on("pointerover", () => {
            this.game.talk.lockConv = true;
            this.cursor.show("hand");
        });

        button.on("pointerout", () => {
            this.game.talk.lockConv = false;
            this.cursor.show("none");
        });
    }

    closeHelp(helpPage) {
        helpPage.visible = false;
        this.playSound("switch");
        this.game.talk.lockConv = false;
    }

    createClose() {
        const close = this.addContainer(1469, 42);
        const closeButtonLayer = this.addContainer(0, 0, close);
        this.target = closeButtonLayer;
        const closeButton = this.addButton("closeButton", [-28, -28]);

        const closePage = this.addContainer(0, 0, close);
        closePage.visible = false;
        this.target = closePage;

        // closePanel
        this.add.image(-1468, -44, "close/0002");
        this.addBlocker(-1468, -44, "closeBlocker");
        this.addButton("closeCross", [-28, -28]);
        const noButton = this.addButton("noButton", [-1052, 383]);
        const yesButton = this.addButton("yesButton", [-1052, 439]);

        // closeQuestion
        this.addText(-1065, 326, "Are you sure you want to quit this mission?", { font: "BurbankBigCondensedBlack", size: 36, align: "center", width: 744, wrap: true });

        // noText
        this.addText(-1069, 390, "No, I want to keep playing.", { font: "BurbankBigRegularBlack", size: 32, align: "center", width: 744, wrap: true });

        // yesText
        this.addText(-1069, 448, "Yes, I'll start it again some other time.", { font: "BurbankBigRegularBlack", size: 32, align: "center", width: 744, wrap: true });
        this.target = null;

        // All interactive events start here
        this.lockConvOnHover(closeButton);
        closeButton.on("pointerup", () => {
            closeButtonLayer.visible = false;
            closePage.visible = true;
            this.cursor.show("none");
            this.game.talk.lockConv = true;
        });

        noButton.on("pointerup", () => {
            closeButtonLayer.visible = true;
            closePage.visible = false;
            this.cursor.show("none");
            this.game.talk.lockConv = false;
        });

        yesButton.on("pointerup", () => this.scene.leave());
        // All interactive events end here
    }

    showBriefing(onStart) {
        this.briefing.create(() => {
            this.controls.visible = true;
            onStart();
        });
    }

    showMapButton(visible) {
        this.map.setVisible(visible);
    }

    showControls(visible) {
        this.cursor.setVisible(visible);
        this.inventory.container.visible = visible;
        this.codeBox.container.visible = visible;
    }

    createRoomContainer() {
        return this.addContainer(0, 0, this.screen);
    }

    setScreenPosition(x, y) {
        this.screen.setPosition(x * 2, y * 2);
    }

    pressKey(event) {
        if(this.questions.typeAnswer(event)) {
            return;
        }

        if(event.keyCode === 32) {
            this.speech.pressSpace();
            this.phoneMessage?.pressSpace();
        }
    }

    tick() {
        const pointer = this.scene.input.activePointer;
        this.briefing.tick();
        this.missionLayer?.tick?.();
        this.inventory.tick(pointer);
        this.codeBox.tick(pointer);
        this.messageBox.tick();
        this.loading.tick();
        this.hzarrows.visible = this.controls.visible && this.game.scrollable;
        this.vtarrows.visible = this.controls.visible && this.game.vertscrollable;
    }
}

class MissionBriefing extends MissionLayer {
    create(onStart) {
        const { title, briefing, briefingSize = 76 } = this.game.mission.text;

        // briefingBackground
        this.add.image(23, 9, "briefingBackground");
        const startButton = this.addButton("startButton", [499, 715]);

        // briefing
        this.briefing = this.addText(80, 222, "", { font: "cplcd", size: briefingSize, color: "#66ff33", lineSpacing: 10 });

        // missionLabel
        this.addText(80, 142, "MISSION:", { font: "cplcd", size: 76, color: "#ffff00", align: "justify" });

        // missionTitle
        this.addText(80, 62, title, { font: "cplcd", size: 76, color: "#ffff00", align: "center", width: 1348 });

        // startText
        this.addText(538, 748, "START MISSION", { font: "cplcd", size: 72, color: "#ffff00", align: "center", width: 434, wrap: true, lineSpacing: -4 });

        startButton.on("pointerup", () => {
            this.close();
            onStart();
        });

        this.phraseToType = briefing;
        this.music = this.scene.playSound("intromusic", 1, 0);
        this.music?.once("destroy", () => this.forgetMusic());
        this.fadeMusic(0.5);
    }

    fadeMusic(volume) {
        if(this.music != null) {
            this.scene.tweens.add({ targets: this.music, volume: volume, duration: 2000 });
        }
    }

    forgetMusic() {
        this.scene.tweens.killTweensOf(this.music);
        this.music = null;
    }

    tick() {
        if(this.phraseToType === "") {
            return;
        }

        this.briefing.setText(this.briefing.text + this.phraseToType[0]);
        this.phraseToType = this.phraseToType.slice(1);
    }

    close() {
        this.phraseToType = "";
        this.fadeMusic(0);
        this.container.visible = false;
    }
}

class MissionCodeBox extends MissionLayer {
    create() {
        this.container.setPosition(1174, 910);

        // codeBox
        this.add.image(0, 0, "codeBox/0001");

        // codeButton
        this.codeButton = this.addHitArea(-1, 0, "codeButtonHit", false);
        this.codeButton.on("pointerover", () => this.slideSound("whooshup"));
        this.codeButton.on("pointerout", () => this.slideSound("whooshDown"));
    }

    slideSound(name) {
        if(this.game.codeOn) {
            this.playSound(name);
        }
    }

    tick(pointer) {
        const container = this.container;
        const open = this.game.codeOn && this.isPointerOver(pointer, this.codeButton);
        container.y += ((open ? 420 : 910) - container.y) / 5;
    }
}

class MissionCursor {
    constructor(shell) {
        this.scene = shell.scene;
        this.frame = 1;
        this.item = 1;

        // cursor
        this.art = shell.add.sprite(-47, -52, "cursor/0001");

        // itemArt
        this.itemArt = this.scene.add.sprite(-74, -86, this.scene.assetKey + "items", "item/0001");
        this.itemArt.setOrigin(0, 0);
        shell.container.add(this.itemArt);
    }

    show(name) {
        const frame = CURSORS[name];
        this.frame = frame;
        this.art.setFrame(`cursor/${frameNumber(frame)}`);
        this.scene.input.setDefaultCursor(frame > 2 ? "none" : "default");
    }

    setVisible(visible) {
        this.art.visible = visible;
        this.itemArt.visible = visible;
    }

    hide() {
        this.art.visible = false;
        this.frame = 1;
        this.scene.input.setDefaultCursor("default");
    }

    setItem(item) {
        this.item = item;
        this.itemArt.stop();
        this.itemArt.setFrame(`item/${frameNumber(item)}`);
    }

    follow(pointer) {
        this.art.setPosition(pointer.x - 47, pointer.y - 52);
        this.itemArt.setPosition(pointer.x - 74, pointer.y - 86);
        if(this.frame > 2) {
            this.scene.input.manager.canvas.style.cursor = "none";
        }
    }
}
