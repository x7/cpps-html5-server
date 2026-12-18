import Phaser from "phaser";
import { playSound } from "../movie/movieGameHelper.js";
import { WaterPenguin } from "./waterPenguin.js";

const JUMP_TICKS = 12;
const LAND_TICKS = 10;

export class WaterPlayer {
    constructor(game, info) {
        this.game = game;
        this.seat = info.seat;
        this.name = info.name;
        this.sensei = info.sensei;
        this.colour = info.sensei ? 0x93a0a4 : game.scene.getPlayerColor(info.color);
        this.isLocal = info.seat === game.scene.seat;
        this.hasFallen = false;
        this.summonedElement = null;
        this.jump = null;
        this.goesToGong = false;

        this.jumpingClip = game.jumpers.attach("lib_player", `player${info.seat}`, info.seat + 1);
        this.jumpingClip.visible = false;
        this.penguin = new WaterPenguin(this);
        this.standOn(game.board.getCell(info.cell));
    }

    standOn(cell) {
        this.cell = cell;
        cell.player = this;
        this.penguin.moveTo(cell.clip.child("player"));
    }

    summon(element) {
        this.summonedElement = element;
        this.penguin.summon(element);
    }

    unsummon() {
        this.summonedElement = null;
        this.penguin.play("idle");
    }

    throwElement(element) {
        this.summonedElement = null;
        this.penguin.throwElement(element);
    }

    jumpTo(cell) {
        this.land();
        this.cell.player = null;
        cell.player = this;
        this.startJump(cell, () => {
            this.standOn(cell);
            this.game.openStones();
        });
        this.game.openStones();
    }

    jumpToGong() {
        const { bridge } = this.game;
        this.startJump(bridge, () => {
            this.penguin.moveTo(bridge.clip.child("player"));
            this.penguin.play("v");
            this.game.onGongReached();
        });
    }

    startJump(target, onLand) {
        const from = new Phaser.Math.Vector2(this.cell.getPlace());
        const to = new Phaser.Math.Vector2(target.getPlace());
        const top = from.clone().lerp(to, 0.5);
        top.y -= Phaser.Math.Clamp(50 + from.distance(to) / 2, 50, 200);

        this.jump = { curve: new Phaser.Curves.QuadraticBezier(from, top, to), to, target, onLand, ticks: 0 };
        this.penguin.moveTo(this.jumpingClip);
        this.penguin.play("jump");
        this.placeJump();
    }

    // the stones keep floating down during a jump
    placeJump() {
        const { curve, to, target, ticks } = this.jump;
        const place = curve.getPoint(ticks / JUMP_TICKS);
        const { x, y } = target.getPlace();
        this.jumpingClip.setPosition(place.x + x - to.x, place.y + y - to.y);
    }

    update() {
        this.penguin.update();
        if(this.jump == null) {
            return;
        }

        this.jump.ticks++;
        this.placeJump();
        if(this.jump.ticks === LAND_TICKS) {
            this.penguin.play("land");
        }

        if(this.jump.ticks === JUMP_TICKS) {
            this.land();
        }
    }

    land() {
        if(this.jump == null) {
            return;
        }

        const { onLand } = this.jump;
        this.jump = null;
        onLand();
        if(this.goesToGong) {
            this.goesToGong = false;
            this.jumpToGong();
        }
    }

    ringGong() {
        if(this.jump == null) {
            this.jumpToGong();
            return;
        }

        this.goesToGong = true;
    }

    fall() {
        this.land();
        this.hasFallen = true;
        this.penguin.play("d");
        playSound(this.game.scene, "sfx_falling", { volume: 0.4 });
    }
}
