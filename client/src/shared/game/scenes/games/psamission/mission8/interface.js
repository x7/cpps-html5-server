import Phaser from "phaser";
import { Mission3Inventory } from "../mission3/interface.js";
import { MissionLayer } from "../missionLayer.js";
import { MissionMap } from "../missionMap.js";
import { ITEMS } from "./items.js";
import { isShopSunk } from "./mission8Room.js";

const CALM_DOWN_TIME = 5000;
const SHAKE_PAUSE = 2000;
const SHAKES_NEEDED = 10;
const SHAKE_SPEED = 0.2;
const FAST_MOVE = 150;

export class Mission8Map extends MissionMap {
    create() {
        super.create();
        this.pieces = {
            left: this.addPiece("leftPiece", 156, 15, "left"),
            right: this.addPiece("rightPiece", 159, 17, "right"),
            whole: this.addPiece("wholeMap", 156, 14, "whole")
        };

        this.views = {
            left: this.createView("leftView", [795, 190], [[0, 708, 354], [2, 750, 493], [4, 788, 631]]),
            right: this.createView("rightView", [811, 176], [[1, 770, 338], [3, 812, 477], [5, 850, 615]]),
            whole: this.createView("wholeView", [895, 148], [
                [0, 597, 380], [1, 838, 303], [2, 641, 518], [3, 882, 441], [4, 680, 656], [5, 937, 579]
            ])
        };
    }

    createPlaces() {
        const { game } = this;
        this.addPlace("skiVillageButton", [353, 217], [353, 205], () => game.goToRoom("skivillage", -1140));
        this.addPlace("plazaButton", [963, 393], [963, 393], () => game.goToRoom("plaza", -410));
        this.addPlace("beachButton", [331, 458], [280, 446], () => game.goToRoom("beach", -340));
        this.addPlace("townButton", [650, 397], [593, 385], () => game.goToRoom("town", -550));
        this.addPlace("dockButton", [579, 536], [555, 518], () => game.goToRoom("dock", -2940));
        this.addPlace("fortsButton", [858, 185], [846, 185], () => game.goToRoom("forts", -240));
        this.addPlace("closeButton", [1238, 71], [1241, 73], () => this.close());
    }

    addPiece(frame, x, y, view) {
        const piece = this.add.image(x, y, frame);
        this.makeClickable(piece);
        piece.visible = false;
        piece.on("pointerup", () => this.openView(view));

        return piece;
    }

    createView(frame, closeSpot, turns) {
        const view = this.addContainer(0, 0);
        view.visible = false;
        this.target = view;

        // tunnelMap
        this.add.image(0, 0, frame).setInteractive();
        const closeViewButton = this.addButton("closeViewButton", closeSpot);

        for(const [turn, x, y] of turns) {
            this.add.image(x, y, `${this.game.state.mazePath[turn]}Turn`).setOrigin(0.5).setAngle(-15);
        }

        this.target = null;
        closeViewButton.on("pointerup", () => {
            view.visible = false;
            this.game.invOn = true;
        });

        return view;
    }

    showPiece(name) {
        const { left, right, whole } = this.pieces;
        this.pieces[name].visible = true;
        if(whole.visible) {
            left.visible = false;
            right.visible = false;
        }

        right.x = left.visible ? 247 : 159;
    }

    openView(name) {
        const { game } = this;
        if(game.mapOn && !game.talk.havingConv) {
            this.views[name].visible = true;
            game.invOn = false;
        }
    }
}

export class Mission8Inventory extends Mission3Inventory {
    create() {
        super.create();

        // Creating animations starts here
        this.createAnimation("barrel/0002", 2);
        this.createAnimation("barrel/0003", 3);
        // Creating animations ends here
    }

    placedItem(item) {
        const { map } = this.game.shell;
        if(item === ITEMS.mapPiece1) {
            map.showPiece("left");
        }

        if(item === ITEMS.mapPiece2) {
            map.showPiece("right");
        }
    }

    useItem(slot, slotItem) {
        if(slotItem === ITEMS.tunnelMap) {
            this.game.shell.map.openView("whole");
            return;
        }

        if(slotItem === ITEMS.balloonBox) {
            this.useBalloonBox(slot);
            return;
        }

        if(slotItem === ITEMS.superHelium && this.game.heldItem === ITEMS.deflatedBalloon) {
            this.fillBalloon(slot);
            return;
        }

        if(slotItem === ITEMS.newspaper && this.game.emptyHanded) {
            this.takeFrom(slot, ITEMS.mapPiece2, ITEMS.readNewspaper);
            this.game.showMessage("inventory", "message7");

            return;
        }

        if(this.isPair(slotItem, ITEMS.mapPiece1, ITEMS.mapPiece2)) {
            this.takeFrom(slot, ITEMS.nothing, ITEMS.tunnelMap);
            this.game.shell.map.showPiece("whole");

            return;
        }

        super.useItem(slot, slotItem);
    }

    takeFrom(slot, heldItem, slotItem) {
        this.game.heldItem = heldItem;
        slot.gridItem = slotItem;
        this.goto(slot, slotItem);
        this.playSound("getobject");
    }

    useBalloonBox(slot) {
        const { game } = this;
        if(game.heldItem === ITEMS.deflatedBalloon) {
            game.heldItem = ITEMS.nothing;
            this.playSound("placeobject");

            return;
        }

        if(!game.emptyHanded) {
            game.showMessage("inventory", "message3");
            return;
        }

        if(this.hasItem(ITEMS.deflatedBalloon)) {
            game.showMessage("inventory", "message9");
            return;
        }

        this.takeFrom(slot, ITEMS.deflatedBalloon, ITEMS.balloonBox);
    }

    fillBalloon(slot) {
        if(this.hasItem(ITEMS.balloon)) {
            this.game.showMessage("inventory", "message6");
            return;
        }

        this.takeFrom(slot, ITEMS.balloon, ITEMS.superHelium);
        this.playSound("balloonFill", 1, 50);
    }
}

export class Mission8ShellLayer extends MissionLayer {
    create() {
        // barrelBurst
        this.barrelBurst = this.add.sprite(0, 0, "barrelBurst/0001");
        this.barrelBurst.visible = false;

        // sodaSplash
        this.sodaSplash = this.add.sprite(0, 0, "sodaSplash/0001");
        this.sodaSplash.visible = false;

        // Creating animations starts here
        this.createAnimation("gPhone/0002", 75);
        this.createSequence("barrelBurst", 1, 5);
        this.createSequence("sodaSplash", 1, 23);
        // Creating animations ends here

        this.shakes = [];
        this.nextShakeTime = 0;
        this.shownLevel = 1;
    }

    tick() {
        const { x, y } = this.scene.input.activePointer;
        const { itemArt } = this.game.shell.cursor;
        if(this.game.heldItem !== ITEMS.barrel) {
            this.lastMove = null;
            this.calmSince = this.scene.time.now;
            this.shownLevel = 1;
            itemArt.angle = 0;

            return;
        }

        const last = this.lastMove ?? { x: x, y: y, turnX: 0, turnY: 0 };
        const moveX = x - last.x;
        const moveY = y - last.y;
        const turnX = Math.sign(moveX) || last.turnX;
        const turnY = Math.sign(moveY) || last.turnY;
        this.lastMove = { x: x, y: y, turnX: turnX, turnY: turnY };
        this.tiltBarrel(itemArt, moveX / 2);
        this.calmDown(Math.abs(moveX) > FAST_MOVE || Math.abs(moveY) > FAST_MOVE);
        if(turnX !== last.turnX || turnY !== last.turnY) {
            this.addShake(x, y);
        }

        this.showLevel(itemArt);
    }

    tiltBarrel(itemArt, angle) {
        const { x, y } = this.scene.input.activePointer;
        const corner = new Phaser.Math.Vector2(-74, -86).rotate(Phaser.Math.DegToRad(angle));
        itemArt.angle = angle;
        itemArt.setPosition(x + corner.x, y + corner.y);
    }

    calmDown(movingFast) {
        const { state } = this.game;
        const { now } = this.scene.time;
        if(movingFast || state.pressureLevel === 1) {
            this.calmSince = now;
            return;
        }

        if(now - this.calmSince >= CALM_DOWN_TIME) {
            this.calmSince = now;
            state.pressureLevel--;
        }
    }

    addShake(x, y) {
        const { now } = this.scene.time;
        if(now < this.nextShakeTime) {
            return;
        }

        if(now - (this.shakes.at(-1)?.time ?? now) > 1000) {
            this.shakes = [];
        }

        this.shakes.push({ x: x, y: y, time: now });
        if(this.shakes.length < SHAKES_NEEDED) {
            return;
        }

        if(this.shakeSpeed() > SHAKE_SPEED) {
            this.addPressure();
        }

        this.shakes = [];
        this.nextShakeTime = now + SHAKE_PAUSE;
    }

    shakeSpeed() {
        const { shakes } = this;
        const distance = shakes.slice(1).reduce((sum, { x, y }, idx) => sum + Math.hypot(x - shakes[idx].x, y - shakes[idx].y), 0);

        return distance / (shakes.at(-1).time - shakes[0].time);
    }

    addPressure() {
        const { state } = this.game;
        state.pressureLevel++;
        if(state.pressureLevel === 4) {
            this.burstBarrel();
        }
    }

    showLevel(itemArt) {
        const { pressureLevel } = this.game.state;
        if(this.game.heldItem !== ITEMS.barrel || this.shownLevel === pressureLevel) {
            return;
        }

        this.shownLevel = pressureLevel;
        if(pressureLevel === 1) {
            this.game.heldItem = ITEMS.barrel;
            return;
        }

        itemArt.play(`items/barrel/000${pressureLevel}`);
    }

    burstBarrel() {
        const { game, barrelBurst, sodaSplash } = this;
        const { x, y } = this.scene.input.activePointer;
        game.heldItem = ITEMS.nothing;
        game.state.pressureLevel = 1;
        barrelBurst.setPosition(x - 601, y - 414);
        barrelBurst.visible = true;
        this.playSound("sodaBurst");
        this.play(barrelBurst, 1, () => {
            barrelBurst.visible = false;
            sodaSplash.visible = true;
            this.play(sodaSplash, 1, () => {
                sodaSplash.visible = false;
            });

            this.warnPlayer();
        });
    }

    warnPlayer() {
        const { screen } = this.game.shell;
        const nearBarrels = screen.x > -5260 && screen.x < -2660;
        if(this.game.curLocation === "lighthouse" && isShopSunk(this.game.state) && nearBarrels) {
            screen.x = -4060;
            this.game.talk.startDialog("barrelPenguin", 3);
        }
    }
}
