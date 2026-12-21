import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class BehindLodgeRoom extends MissionRoom {
    create() {
        this.still = true;
        this.anchors = {
            fishing: [{ frame: 3, x: 985, y: 501 }],
            creature: [{ frame: 1, x: 652, y: 383 }]
        };

        // behindlodgeBackground
        this.add.image(32, 18, "behindlodgeBackground");

        // lodge
        this.add.image(22, 4, "lodge");

        const lodgeDoor = this.addButton("lodgeDoor", [59, 253], [59, 253], [68, 248]);

        // behindLodgeFront
        this.add.image(6, 10, "behindLodgeFront");

        // pizzaBox
        const pizzaBox = this.addLoop(1095, 496, "pizzaBox", 69);

        // fur
        const fur = this.add.image(671, 482, "fur");

        // fishing
        const fishing = this.add.sprite(824, 440, "fishing/0001");

        const fishingButton = this.addHitArea(889, 430, "fishingButtonHit");

        // crabShadow
        const crabShadow = this.add.sprite(528, 362, "crabShadow/0001/0001");

        // trapStanding
        const trapStanding = this.add.image(637, 51, "trapStanding");

        // trapHanging
        const trapHanging = this.add.image(773, 49, "trapHanging");

        // creature
        const creature = this.add.sprite(516, 346, "creature/0001");
        const creaturePart2 = this.add.sprite(516, 26, "creaturePart2/0001");
        const creaturePart3 = this.add.sprite(836, 346, "creaturePart3/0001");
        const creaturePart4 = this.add.sprite(996, 346, "creaturePart4/0001");

        const snowButton = this.addHitArea(860, 42, "snowButtonHit");
        const creatureButton = this.addHitArea(550, 342, "creatureButtonHit");
        const netButton = this.addHitArea(687, 568, "netButtonHit");
        const caughtCrabButton = this.addHitArea(845, 78, "caughtCrabButtonHit");

        // Creating animations starts here
        this.createAnimation("fishing/0001", 45);
        this.createAnimation("fishing/0002", 45);
        this.createAnimation("fishing/0003", 450);
        this.createAnimation("crabShadow/0001", 43, 0);
        this.createAnimation("crabShadow/0002", 23, 0);
        this.createAnimation("crabShadow/0003", 28, 0);
        this.createAnimation("crabShadow/0004", 43, 0);
        this.createAnimation("crabShadow/0005", 43, 0);
        this.createSequence("creature", 3, 111);
        this.createSequence("creature", 115, 120);
        this.createSequence("creature", 125, 138);
        this.createSequence("creature", 140, 442);
        this.createSequence("creature", 444, 570);
        // Creating animations ends here

        fishing.labels = { start: 1, default1: 2, talking: 3 };
        creature.labels = { growling: 2, prowling: 3, smellingCandle: 139, walkingOut: 140, caught: 443, pulledUp: 444 };
        this.characters = { fishing: fishing, creature: creature };
        this.creature = creature;
        this.crabShadow = crabShadow;
        this.fur = fur;
        this.music = null;
        this.musicVolume = 35;
        this.fading = false;
        this.followFrames(creature, creaturePart2, creaturePart3, creaturePart4);
        this.showOnFrames(fishing, fishingButton, 1);
        this.showOnFrames(creature, crabShadow, 1, 125);
        this.showOnFrames(creature, trapStanding, 118, 400);
        this.showOnFrames(creature, trapHanging, 417, 570);
        this.showOnFrames(creature, snowButton, 1, 114);
        this.showOnFrames(creature, creatureButton, 1, 114);
        this.showOnFrames(creature, netButton, 120, 124);
        this.showOnFrames(creature, caughtCrabButton, 570);
        this.soundOnFrames(creature, "netDrop", 115);
        this.soundOnFrames(creature, "crabWalk", 206);
        this.onFrame(creature, 2, () => this.startMusic());
        this.onFrame(creature, 120, () => this.startMusic());
        this.onFrame(creature, 125, () => this.playSound("pop", 1, 60));
        this.onFrame(creature, 521, () => {
            fur.visible = true;
        });

        fishing.on("animationrepeat", () => {
            if(currentFrame(fishing) !== 3) {
                fishing.anims.repeatDelay = Math.random() * 6500;
            }
        });

        // Setting all interactives sprites starts here
        this.makeClickable(fur);
        // Setting all interactives sprites ends here

        // All interactive events start here
        fishingButton.on("pointerup", () => {
            if(this.holding(ITEMS.pizzaBox)) {
                this.startDialog("fishing", 2);
                this.game.swapItem(ITEMS.pizzaBox, ITEMS.nothing);
                this.state.gavePizza = true;
                pizzaBox.visible = true;
                return;
            }

            this.startDialog("fishing", this.state.gavePizza ? 3 : 1);
        });

        snowButton.on("pointerup", () => this.setTrap("message1"));
        creatureButton.on("pointerup", () => this.setTrap("message9"));

        netButton.on("pointerup", () => {
            this.heldAction("behindLodge", {
                [ITEMS.candle]: () => this.lureCrab(),
                [ITEMS.nothing]: "message5"
            }, "message6");
        });

        caughtCrabButton.on("pointerup", () => {
            if(!this.emptyHanded) {
                this.showMessage("behindLodge", "message7");
                return;
            }

            this.takeItem(ITEMS.crab, "haveCrab");
            this.showCreature(!this.state.haveCrab);
        });

        fur.on("pointerup", () => this.takeItem(ITEMS.tuftOfFur, "haveFur", fur));
        this.exitButton(lodgeDoor, "up", () => this.game.goToRoom("lodge", -640));
        // All interactive events end here

        const { haveTracking, haveCrab, haveFur, gavePizza, crabCaught } = this.state;
        fishing.visible = !haveTracking;
        this.goto(fishing, "start");
        pizzaBox.visible = gavePizza && !haveTracking;
        fur.visible = crabCaught && !haveFur;
        this.moveShadow(1);
        this.goto(creature, this.pickCreatureFrame());
        this.showCreature(haveTracking && !haveCrab);
    }

    enter() {
        super.enter();
        const { haveTracking, trapSet, crabCaught } = this.state;
        if(!haveTracking || trapSet || crabCaught) {
            return;
        }

        this.state.sawCreature = true;
        this.scene.time.delayedCall(1000, () => this.growl(1));
    }

    tick() {
        if(!this.fading || this.musicVolume === 0) {
            return;
        }

        this.musicVolume--;
        this.music?.setVolume(this.musicVolume / 100);
    }

    startMusic() {
        this.music ??= this.scene.playSound("crabMusic", 99, this.musicVolume);
    }

    pickCreatureFrame() {
        const { crabCaught, trapSet } = this.state;
        if(crabCaught) {
            return 570;
        }

        return trapSet ? 120 : 1;
    }

    showCreature(visible) {
        const { creature } = this;
        this.showObjects([creature, ...creature.followers], visible);
        this.refresh(creature);
    }

    moveShadow(pose) {
        this.goto(this.crabShadow, pose);
        this.crabShadow.once("animationcomplete", () => {
            const nextPose = Math.floor(Math.random() * 4) + 1;
            this.moveShadow(nextPose === pose ? 5 : nextPose);
        });
    }

    growl(line) {
        if(this.game.room === this && !this.state.trapSet) {
            this.game.talk.startLine("creature", line);
        }
    }

    setTrap(emptyKey) {
        this.heldAction("behindLodge", {
            [ITEMS.nothing]: emptyKey,
            [ITEMS.rope]: "message2",
            [ITEMS.net]: "message3",
            [ITEMS.candle]: "message8",
            [ITEMS.trap]: () => {
                this.game.heldItem = ITEMS.nothing;
                this.state.trapSet = true;
                this.play(this.creature, 115);
            }
        }, "message4");
    }

    lureCrab() {
        this.game.heldItem = ITEMS.nothing;
        this.state.crabCaught = true;
        this.game.lockControls(true);
        this.play(this.creature, 125, () => this.startDialog("creature", 4));
    }

    gotoCharacter(name, frame) {
        if(name === "creature") {
            this.moveCreature(frame);
            return;
        }

        super.gotoCharacter(name, frame);
    }

    moveCreature(frame) {
        const { creature, game } = this;
        const { trapSet, crabCaught } = this.state;
        if(trapSet && !crabCaught) {
            return;
        }

        if(frame === "prowling") {
            this.play(creature, frame, () => this.growl(Math.floor(Math.random() * 3) + 1));
            return;
        }

        if(frame === "walkingOut") {
            game.lockControls(true);
            this.play(creature, frame, () => {
                this.fading = true;
                this.startDialog("creature", 5);
            });
            return;
        }

        if(frame === "pulledUp") {
            game.lockControls(true);
            this.play(creature, frame, () => game.lockControls(false));
            return;
        }

        this.goto(creature, frame);
    }
}
