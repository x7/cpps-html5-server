import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class RoofTopRoom extends MissionRoom {
    create() {
        this.still = true;

        // rooftopBackground
        this.add.image(10, 12, "rooftopBackground");

        // ncLights
        const ncLights = this.add.sprite(408, -115, "ncLights/0001");

        // roof
        this.add.image(16, 19, "roof");

        const officeDoor = this.addButton("officeDoor", [96, 210], [96, 210], [136, 238]);

        // magnet
        const magnet = this.add.image(697, 66, "magnet");

        // snowPile
        this.add.image(940, 680, "snowPile");

        // cable
        const cable = this.add.image(536, 53, "cable");

        // roofVent
        this.add.image(520, 476, "roofVent");

        // sparks
        const sparks = this.add.sprite(835, 347, "sparks/0001");

        // snow
        this.add.image(20, 298, "snow");

        // powerBoxShadow
        const powerBoxShadow = this.add.image(676, 480, "powerBoxShadow");

        // powerBoxBlowUp
        const powerBoxBlowUp = this.add.sprite(385, -49, "powerBoxBlowUp/0001");

        // brokenPowerBox
        const brokenPowerBox = this.add.image(685, 325, "brokenPowerBox");

        // floorWire
        const floorWire = this.add.image(780, 325, "floorWire");

        // wire
        const wire = this.add.image(782, 360, "wire");

        // powerBox
        const powerBox = this.add.image(683, 334, "powerBox");

        // powerBoxLights
        const powerBoxLights = this.addLoop(755, 451, "powerBoxLights", 200);

        // boxLid
        const boxLid = this.add.sprite(590, 403, "boxLid/0001");

        const boxLidButton = this.addHitArea(695, 509, "boxLidButtonHit");
        const powerBoxButton = this.addHitArea(695, 509, "powerBoxButtonHit");

        // furMc
        const furMc = this.add.sprite(570, 522, "furMc/0001");

        // Creating animations starts here
        this.createAnimation("ncLights/0001", 70);
        this.createAnimation("sparks/0001", 200);
        this.createSequence("powerBoxBlowUp", 1, 69);
        this.createAnimation("ncLights/0002", 15, 0);
        this.createAnimation("powerBoxBlowUp/0069", 122, 0);
        this.createAnimation("boxLid/0002", 173, 0);
        // Creating animations ends here

        this.ncLights = ncLights;
        this.sparks = sparks;
        this.powerBoxBlowUp = powerBoxBlowUp;
        this.boxLid = boxLid;
        this.scenes = {
            working: [powerBoxShadow, floorWire, wire, powerBox, powerBoxLights, boxLid],
            blowingUp: [powerBoxBlowUp],
            broken: [brokenPowerBox]
        };
        this.showOnFrames(boxLid, boxLidButton, 1);
        this.showOnFrames(boxLid, powerBoxButton, 3);
        for(const frame of [38, 73, 103, 139]) {
            this.onLoopFrame(boxLid, 2, frame, () => this.playSound("wrench"));
        }

        this.onLoopFrame(boxLid, 2, 170, () => this.playSound("lid"));

        // Setting all interactives sprites starts here
        this.makeClickable(magnet);
        this.makeClickable(cable);
        this.makeClickable(furMc);
        // Setting all interactives sprites ends here

        // All interactive events start here
        magnet.on("pointerup", () => this.showMessage("roofTop", this.state.boxBlown ? "message4" : "message3"));
        cable.on("pointerup", () => this.showMessage("roofTop", "message2"));
        boxLidButton.on("pointerup", () => this.openLid());
        powerBoxButton.on("pointerup", () => this.game.goToRoom("powerbox"));

        furMc.on("pointerup", () => {
            this.showMessage("roofTop", "message1");
            this.takeItem(ITEMS.fur, "haveEvidence", furMc);
        });

        this.exitButton(officeDoor, "left", () => this.game.goToRoom("office", -1160));
        // All interactive events end here

        furMc.visible = !this.state.haveEvidence;
    }

    enter() {
        super.enter();
        const { boxBlown, boxBlowingUp, boxOpen } = this.state;
        this.goto(this.ncLights, boxBlown ? 3 : 1);
        this.goto(this.sparks, boxBlown ? 2 : 1);
        this.goto(this.boxLid, boxOpen ? 3 : 1);
        if(boxBlown) {
            this.showScene("broken");
            return;
        }

        if(boxBlowingUp) {
            this.blowUp();
            return;
        }

        this.showScene("working");
        this.playSound("hum", 999, 50);
    }

    openLid() {
        const { game } = this;
        if(!this.holding(ITEMS.wrench)) {
            this.showMessage("roofTop", this.emptyHanded ? "message5" : "message6");
            return;
        }

        game.heldItem = ITEMS.nothing;
        game.invOn = false;
        game.shell.blocker.visible = true;
        this.state.boxOpen = true;
        this.goto(this.boxLid, 2);
        this.boxLid.once("animationcomplete", () => {
            this.goto(this.boxLid, 3);
            game.invOn = true;
            game.heldItem = ITEMS.wrench;
            game.shell.blocker.visible = false;
        });
    }

    blowUp() {
        const { powerBoxBlowUp } = this;
        this.showScene("blowingUp");
        this.game.lockControls(true);
        this.play(powerBoxBlowUp, 1, () => {
            this.goto(this.sparks, 2);
            this.goto(this.ncLights, 2);
            this.ncLights.once("animationcomplete", () => this.cutPower());
            powerBoxBlowUp.once("animationcomplete", () => {
                this.state.boxBlown = true;
                this.showMessage("roofTop", "message7");
                this.game.lockControls(false);
                this.game.scrollable = false;
            });
        });
    }

    cutPower() {
        const { lights } = this.game.shell;
        this.state.powerOn = false;
        lights.switchLights("nightclub", false);
        lights.switchLights("boilerroom", false);
    }
}

export class PowerBoxRoom extends MissionRoom {
    create() {
        this.still = true;

        // powerboxBackground
        this.add.image(2, -4, "powerboxBackground");

        // warningLights
        this.add.image(798, 33, "warningLights");

        // warningLightsOn
        this.addLoop(798, 33, "warningLightsOn", 38);

        // boxInside
        this.add.image(359, 62, "boxInside");

        // spark1
        this.addLoop(642, 430, "spark1", 305);

        // spark2
        this.addLoop(661, 487, "spark2", 270);

        // spark3
        this.addLoop(678, 530, "spark3", 271);

        // spark4
        this.addLoop(723, 407, "spark4", 360);

        // spark5
        this.addLoop(722, 416, "spark5", 297);

        // spark6
        this.addLoop(815, 413, "spark6", 265);

        // spark7
        this.addLoop(733, 497, "spark7", 385);

        // spark8
        this.addLoop(628, 440, "spark8", 340);

        // spark9
        this.addLoop(776, 453, "spark9", 250);

        // spark10
        this.addLoop(668, 440, "spark10", 295);

        // spark11
        this.addLoop(639, 492, "spark11", 400);

        // spark12
        this.addLoop(673, 588, "spark12", 320);

        // circuits
        this.add.image(584, 135, "circuits");

        // tubes
        this.add.image(454, 284, "tubes");

        // bulbGlow
        this.addLoop(520, 290, "bulbGlow", 15);

        // coil
        this.add.image(463, 228, "coil");

        // bulbGlow2
        this.addLoop(469, 285, "bulbGlow2", 15);

        // gauge
        this.add.image(446, 155, "gauge");

        // gaugeNeedle
        this.addLoop(905, 614, "gaugeNeedle", 92);

        // gaugeLight
        this.addLoop(1003, 586, "gaugeLight", 2);

        // paperClipMc
        const paperClipMc = this.add.sprite(-40, -47, "paperClipMc/0001");

        const leftExit = this.addHitArea(3, 88, "leftExitHit", false);
        const rightExit = this.addHitArea(1435, 88, "rightExitHit", false);
        const topExit = this.addHitArea(2, 19, "topExitHit", false);
        const circuitsButton = this.addHitArea(436, 121, "circuitsButtonHit");

        // Creating animations starts here
        this.createSequence("paperClipMc", 2, 71);
        // Creating animations ends here

        this.showOnFrames(paperClipMc, leftExit, 1);
        this.showOnFrames(paperClipMc, rightExit, 1);
        this.showOnFrames(paperClipMc, topExit, 1);

        // All interactive events start here
        circuitsButton.on("pointerup", () => {
            const wrongTools = { [ITEMS.nothing]: "message1", [ITEMS.scissors]: "message2", [ITEMS.comb]: "message3", [ITEMS.wrench]: "message4", [ITEMS.bootDisk]: "message5", [ITEMS.fur]: "message6" };
            this.heldAction("powerBox", { ...wrongTools, [ITEMS.paperClip]: () => this.usePaperClip(paperClipMc) }, "message7");
        });

        this.closeUpExits([leftExit, rightExit, topExit], () => this.game.goToRoom("rooftop"));
        // All interactive events end here
    }

    enter() {
        super.enter();
        this.playSound("hum", 999);
    }

    usePaperClip(paperClipMc) {
        this.game.invOn = false;
        this.game.heldItem = ITEMS.nothing;
        this.play(paperClipMc, 2, () => {
            this.state.boxBlowingUp = true;
            this.game.goToRoom("rooftop");
        });
    }
}
