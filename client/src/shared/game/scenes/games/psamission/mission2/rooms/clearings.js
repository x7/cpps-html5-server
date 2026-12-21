import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class Clearing1Room extends MissionRoom {
    create() {
        this.width = 1986;

        // clearing1Background
        this.add.image(-150, -24, "clearing1Background");
        this.add.image(3850, -24, "clearing1BackgroundPart2");

        // treeMc
        const treeMc = this.add.sprite(2656, 22, "treeMc/0001");
        const treeShakeButton = this.addHitArea(2859, 446, "treeShakeButtonHit");
        const treeShakeButton2 = this.addHitArea(2760, 342, "treeShakeButton2Hit");

        // treeMc2
        const treeMc2 = this.add.sprite(2656, 22, "treeMc2/0001");
        const treeShakeButton3 = this.addHitArea(2859, 454, "treeShakeButton3Hit");

        // treeMc3
        const treeMc3 = this.add.sprite(2505, 22, "treeMc3/0001");
        const treeShakeButton4 = this.addHitArea(2859, 445, "treeShakeButton4Hit");
        const steeringPotButton = this.addHitArea(2775, 143, "steeringPotButtonHit");

        // shakenTree
        const shakenTree = this.add.image(2689, 33, "shakenTree");
        const treePotButton = this.addHitArea(2812, 155, "treePotButtonHit");
        const potHandleButton = this.addHitArea(2793, 142, "potHandleButtonHit");

        // potMc
        const potMc = this.add.sprite(2509, 518, "potMc/0001");

        // clearing1Layer56
        this.add.image(-53, -22, "clearing1Layer56");
        this.add.image(3947, -22, "clearing1Layer56Part2");

        // berryBushMc
        const berryBushMc = this.add.sprite(1234, 397, "berryBushMc/0001");

        // clearing1Layer78
        this.add.image(155, 450, "clearing1Layer78");

        const riverExit = this.addHitArea(677, 287, "riverExitHit", false);
        const pufflesExit = this.addHitArea(2005, 284, "pufflesExitHit", false);
        const crashSiteExit = this.addHitArea(3452, 266, "crashSiteExitHit", false);
        const logButton = this.addHitArea(163, 484, "logButtonHit");

        // Creating animations starts here
        this.createSequence("treeMc", 2, 33);
        this.createSequence("treeMc2", 2, 24);
        this.createSequence("treeMc3", 2, 25);
        this.createSequence("berryBushMc", 2, 11, { rewind: true });
        // Creating animations ends here

        this.scenes = {
            0: [treeMc, treePotButton],
            1: [treeMc2, potHandleButton],
            2: [treeMc3],
            3: [shakenTree]
        };
        this.showOnFrames(treeMc, treeShakeButton, 1);
        this.showOnFrames(treeMc, treeShakeButton2, 1);
        this.showOnFrames(treeMc2, treeShakeButton3, 1);
        this.showOnFrames(treeMc3, treeShakeButton4, 1);
        this.showOnFrames(treeMc3, steeringPotButton, 1);
        for(const tree of [treeMc, treeMc2, treeMc3, berryBushMc]) {
            this.soundOnFrames(tree, "treeshake", 2);
        }

        this.onFrame(treeMc3, 19, () => {
            potMc.visible = true;
            this.state.potFell = true;
        });

        // Setting all interactives sprites starts here
        this.makeClickable(potMc);
        this.makeClickable(berryBushMc);
        // Setting all interactives sprites ends here

        // All interactive events start here
        treeShakeButton.on("pointerup", () => this.shakeTree(treeMc, 1));
        treeShakeButton2.on("pointerup", () => this.shakeTree(treeMc, 1));
        treeShakeButton3.on("pointerup", () => this.shakeTree(treeMc2, 2));
        treeShakeButton4.on("pointerup", () => this.shakeTree(treeMc3, 3));
        steeringPotButton.on("pointerup", () => this.showMessage("clearing1", "message12"));
        treePotButton.on("pointerup", () => this.clickTreePot());
        potHandleButton.on("pointerup", () => this.showMessage("clearing1", "message10"));

        potMc.on("pointerup", () => {
            if(!this.emptyHanded) {
                this.showMessage("inventory", "message7");
                return;
            }

            this.showMessage("clearing1", "message11");
            this.takeItem(ITEMS.pot, "gotPot", potMc);
        });

        berryBushMc.on("pointerover", () => this.play(berryBushMc, 2));
        berryBushMc.on("pointerup", () => this.pickBerry(berryBushMc));

        this.exitButton(riverExit, "up", () => this.game.goToRoom("river", -620));
        this.exitButton(pufflesExit, "up", () => this.game.goToRoom("puffles", -660));
        this.exitButton(crashSiteExit, "up", () => this.game.goToRoom("crashsite", -630));

        logButton.on("pointerup", () => this.showMessage("clearing1", "message1"));
        // All interactive events end here

        potMc.visible = !this.state.gotPot && this.state.potFell;
        this.showScene(this.state.potFell ? 3 : this.state.shakeTree || 0);
    }

    shakeTree(tree, shaken) {
        this.state.shakeTree = shaken;
        this.play(tree, 2, () => {
            if(shaken < 3) {
                this.showScene(shaken);
            }
        });
    }

    clickTreePot() {
        const state = this.state;
        if(this.holding(ITEMS.gogglesOn) || this.holding(ITEMS.survivalGuide)) {
            this.showMessage("clearing1", this.holding(ITEMS.gogglesOn) ? "message5" : "message6");
            return;
        }

        if(state.potClick === 2) {
            this.showMessage("clearing1", "message7");
            return;
        }

        if(state.potClick === 1) {
            this.showMessage("clearing1", "message8");
            state.potClick += 1;

            return;
        }

        this.showMessage("clearing1", "message9");
        state.potClick = 1;
    }

    pickBerry(bush) {
        const game = this.game;
        if(!this.emptyHanded) {
            this.showMessage("clearing1", "message4");
            return;
        }

        if(this.state.berryNum >= 3) {
            this.showMessage("clearing1", "message3");
            return;
        }

        this.showMessage("clearing1", "message2");
        game.heldItem = ITEMS.berry;
        this.playSound("getobject");
        this.play(bush, 2);
    }
}

export class Clearing2Room extends MissionRoom {
    create() {
        this.width = 1975;

        // clearing2Background
        this.add.image(-4, 0, "clearing2Background");
        this.add.image(3996, 0, "clearing2BackgroundPart2");

        // skiMc
        const skiMc = this.add.sprite(1372, 254, "skiMc/0001");

        // clearing2Layer43
        this.add.image(1163, 482, "clearing2Layer43");

        const crashSiteExit = this.addHitArea(492, 289, "crashSiteExitHit", false);
        const pufflesExit = this.addHitArea(3232, 322, "pufflesExitHit", false);
        const logButton = this.addHitArea(2226, 507, "logButtonHit");

        // clearing2Layer999
        this.add.image(3366, 679, "clearing2Layer999");

        // Setting all interactives sprites starts here
        this.makeClickable(skiMc);
        // Setting all interactives sprites ends here

        // All interactive events start here
        skiMc.on("pointerup", () => {
            this.showMessage("clearing2", "message2");
            this.takeItem(ITEMS.ski, "gotSki", skiMc);
        });

        this.exitButton(crashSiteExit, "up", () => this.game.goToRoom("crashsite", -630));
        this.exitButton(pufflesExit, "up", () => this.game.goToRoom("puffles", -660));

        logButton.on("pointerup", () => this.showMessage("clearing2", "message1"));
        // All interactive events end here

        skiMc.visible = !this.state.gotSki;
    }
}
