import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class SportShopRoom extends MissionRoom {
    create() {
        this.width = 1403.4;
        this.anchors = {
            g: [
                { frame: 3, x: 1170, y: 446 },
                { frame: 4, x: 1231, y: 504 },
                { frame: 6, x: 1179, y: 484 },
                { frame: 97, x: 1727, y: 496 }
            ]
        };

        // sportshopBackground
        this.add.image(4, -100, "sportshopBackground");

        // sign
        const sign = this.add.sprite(957, -100, "sign/0001");
        const signOnButton = this.addHitArea(1056, 143, "signOnButtonHit");
        const signOffButton = this.addHitArea(1056, 143, "signOffButtonHit");

        // sportshopLayer9
        this.add.image(28, 338, "sportshopLayer9");

        // chime
        const chime = this.add.sprite(2487, -2, "chime/0001");
        const chimeButton = this.addHitArea(2527, 78, "chimeButtonHit");

        // sportshopLayer20
        this.add.image(1633, 60, "sportshopLayer20");

        const rackButton = this.addHitArea(2360, 197, "rackButtonHit");
        const doorBtn = this.addHitArea(0, 190, "doorBtnHit", false);

        // coveredSled
        const coveredSled = this.add.sprite(1796, 482, "coveredSled/0001");

        // sledMc
        const sledMc = this.add.sprite(1796, 482, "sledMc/0001");

        // sledCover
        const sledCover = this.add.image(1788, 486, "sledCover");

        // g
        const g = this.add.sprite(-14, -191, "g/0001");
        g.labels = { gStart: 1, gConclusion: 2, gDeskTalking: 3, gDeskTalkingRight: 4, enterSecretWord: 5, gDeskTalkingUp: 6, gWalkToSled: 7, gBesideSled: 96, gBesideSledTalking: 97 };
        const gButton = this.addHitArea(1042, 313, "gButtonHit");
        const gSledButton = this.addHitArea(1513, 338, "gSledButtonHit");

        // register
        const register = this.add.sprite(775, 377, "register/0001");
        register.labels = { sale: 1 };
        const registerButton = this.addHitArea(788, 457, "registerButtonHit");

        // bell
        const bell = this.add.sprite(1265, 430, "bell/0001");
        const bellButton = this.addHitArea(1286, 543, "bellButtonHit");

        // Creating animations starts here
        this.createSequence("chime", 2, 37, { rewind: true });
        this.createAnimation("g/0002", 14);
        this.createAnimation("g/0003", 75);
        this.createAnimation("g/0004", 75);
        this.createAnimation("g/0006", 75);
        this.createAnimation("g/0097", 75);
        this.createSequence("g", 7, 95);
        this.createSequence("register", 2, 20);
        this.createSequence("bell", 2, 55, { rewind: true });
        // Creating animations ends here

        this.characters.g = g;
        this.scenes = {
            covered: [coveredSled, sledCover],
            uncovered: [sledMc],
            taken: []
        };
        this.showOnFrames(sign, signOnButton, 1);
        this.showOnFrames(sign, signOffButton, 2);
        this.showOnFrames(chime, chimeButton, 1);
        this.showOnFrames(g, gButton, 1);
        this.showOnFrames(g, gSledButton, 96);
        this.showOnFrames(bell, bellButton, 1);
        this.soundOnFrames(chime, "SSsnd20", 3, 15, 27);

        this.soundOnFrames(g, "SSsnd73", 9, 15, 21, 27, 33, 38);

        for(let frame = 7; frame <= 42; frame++) {
            this.onFrame(g, frame, () => this.screen.x -= 24);
        }

        this.onFrame(g, 5, () => {
            this.game.lockControls(true);
            this.game.shell.questions.open("answer");
        });
        this.onFrame(g, 7, () => {
            this.showScene("taken");
            this.state.gotMission = true;
            this.game.lockControls(true);
            this.play(g, 7);
        });
        this.soundOnFrames(g, "SSsnd83", 54);
        this.onFrame(g, 95, () => {
            this.showScene(this.state.gotSled ? "taken" : "uncovered");
            this.game.lockControls(false);
            this.startDialog("g", 7);
            this.scrollTo(-550);
        });
        this.onLoopFrame(g, 2, 14, () => this.game.goToRoom("conclusion"));
        this.soundOnFrames(register, "SSsnd46", 2);
        this.soundOnFrames(bell, "SSsnd50", 2);

        // Setting all interactives sprites starts here
        this.makeClickable(sledMc);
        this.makeClickable(sledCover);
        // Setting all interactives sprites ends here

        // All interactive events start here
        signOnButton.on("pointerup", () => {
            this.playSound("switch");
            this.nextFrame(sign);
        });

        signOffButton.on("pointerup", () => {
            this.playSound("switch");
            this.prevFrame(sign);
        });

        chimeButton.on("pointerup", () => this.play(chime, 2));
        rackButton.on("pointerup", () => this.showMessage("sportShop", "message3"));

        this.hoverCursor(doorBtn, "up");
        doorBtn.on("pointerup", () => this.game.shell.map.open());

        sledMc.on("pointerup", () => {
            this.takeItem(ITEMS.sled, "gotSled", sledMc);
            this.showMessage("sportShop", "message2");
        });

        sledCover.on("pointerup", () => this.showMessage("sportShop", "message1"));
        gButton.on("pointerup", () => this.talkToG());
        gSledButton.on("pointerup", () => this.goto(g, 95));
        registerButton.on("pointerup", () => this.play(register, 2));
        bellButton.on("pointerup", () => this.play(bell, 2));
        // All interactive events end here
    }

    talkToG() {
        const { gotSled, gotMission, missionReady, gaveRiddle } = this.state;
        this.scrollTo(-130);
        if(gotSled || gotMission) {
            this.startDialog("g", 8);
            return;
        }

        if(missionReady) {
            this.startDialog("g", 6);
            return;
        }

        this.startDialog("g", gaveRiddle ? 3 : 1);
    }

    enter() {
        const state = this.state;
        super.enter();
        if(state.rescued) {
            this.showScene("covered");
            this.scrollTo(-130);
            this.startDialog("g", 9);

            return;
        }

        if(state.gotSled) {
            this.showScene("taken");
            return;
        }

        this.showScene(state.gotMission ? "uncovered" : "covered");
    }
}
