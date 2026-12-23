import Phaser from "phaser";
import { Mission7Room } from "../mission7Room.js";

const WIDTH = 1520;
const HEIGHT = 960;
const HIGHEST_AIM = 280;
const SNOWBALLS = 10;
const BALL_SCALE = 3;
const LOSE_LINE = 6;
const WIN_LINE = 7;
const TARGET = new Phaser.Geom.Ellipse(-138, -187, 120, 132);
const BODY = new Phaser.Geom.Rectangle(-151, -215, 307, 402);
const FACES = { hurt: { length: 19, pose: 4 }, dizzy: { length: 15, pose: 7 } };
const LEVELS = [
    { y: 700, scale: 1, width: 371, moveTime: 6000, steps: 36, sounds: { 12: "leftStep", 30: "rightStep" }, volume: 90 },
    { y: 480, scale: 0.8, width: 324, moveTime: 4500, steps: 15, sounds: { 7: "leftStep", 13: "rightJog" }, volume: 40 },
    { y: 360, scale: 0.6, width: 189, moveTime: 3500, steps: 8, sounds: { 1: "leftJog", 5: "rightJog" }, volume: 20 }
];

export class MinigameRoom extends Mission7Room {
    create() {
        this.still = true;
        this.level = 0;
        this.snowballs = SNOWBALLS;
        this.power = 0;
        this.nextPress = "startPower";

        // minigameBackground
        this.add.image(-2, 0, "minigameBackground");

        // snowballLayer
        this.snowballLayer = this.addContainer(0, 0);

        // player
        this.player = this.addContainer(240, 700);
        this.target = this.player;
        const boy = this.add.sprite(-213, -257, "boy/0001/0001");
        const boyPart2 = this.add.sprite(-213, -257, "boyPart2/0001/0001");
        const boyPart3 = this.add.sprite(-213, -257, "boyPart3/0001/0001");
        const boyPart4 = this.add.sprite(-213, -257, "boyPart4/0001/0001");
        this.target = null;

        // powerGauge
        this.powerGauge = this.add.image(1448, 515, "powerGauge");

        // powerMarker
        this.powerMarker = this.add.image(1432, 818, "powerMarker");

        // snowballsLeft
        this.snowballsLeft = [];
        for(let idx = 0; idx < SNOWBALLS; idx++) {
            this.snowballsLeft.push(this.addSnowball(this.container, 1455 - idx * 60, 65, 1));
        }

        // crosshair
        const crosshair = this.add.image(0, 0, "crosshair");
        crosshair.setOrigin(0.5);

        const throwArea = this.addZone(0, 0, WIDTH, HEIGHT, false);

        // Creating animations starts here
        this.createAnimation("boy/0001", 360);
        this.createAnimation("boy/0002", 120);
        this.createAnimation("boy/0003", 40);
        this.createAnimation("boy/0004", 19);
        this.createPoses("boy", 36, [5, 8]);
        this.createPoses("boy", 15, [6, 9]);
        this.createPoses("boy", 8, [7, 10]);
        this.createSequence("snowball", 3, 8);
        // Creating animations ends here

        this.boy = boy;
        this.followFrames(boy, boyPart2, boyPart3, boyPart4);
        boy.on("animationupdate", (animation, frame) => this.playStep(frame.index));

        // All interactive events start here
        throwArea.input.cursor = "none";
        throwArea.on("pointermove", (pointer, x, y) => crosshair.setPosition(x, y));
        throwArea.on("pointerdown", (pointer, x, y) => {
            crosshair.setPosition(x, y);
            this[this.nextPress]?.(x, y);
        });

        throwArea.on("pointerup", () => this.setPower());
        // All interactive events end here

        this.goto(boy, 1);
        this.walk();
    }

    enter() {
        super.enter();
        this.game.invOn = false;
        this.game.mapOn = false;
    }

    addSnowball(layer, x, y, scale) {
        this.target = layer;
        const snowball = this.add.sprite(x, y, "snowball/0001");
        this.target = null;
        snowball.setOrigin(133 / 440, 122 / 396).setScale(scale / BALL_SCALE);

        return snowball;
    }

    playStep(frame) {
        const { steps, sounds, volume } = LEVELS[this.level];
        const sound = sounds[(frame - 1) % steps + 1];
        if(sound != null && !this.targetHit) {
            this.playSound(sound, 1, volume);
        }
    }

    walk() {
        const { player } = this;
        const { width, moveTime } = LEVELS[this.level];
        player.scaleX *= -1;
        this.walkTween = this.scene.tweens.add({
            targets: player,
            x: player.x <= WIDTH / 2 ? WIDTH - width / 2 - 40 : width / 2 + 40,
            duration: moveTime,
            onComplete: () => this.walk()
        });
    }

    startPower() {
        this.nextPress = null;
        this.choosingPower = true;
        this.movePowerMarker(true);
    }

    movePowerMarker(up) {
        this.powerSound?.stop();
        this.powerSound = this.scene.playSound(up ? "powerUp" : "powerDown", 1, 50);
        this.powerTween = this.scene.tweens.add({
            targets: this.powerMarker,
            y: up ? 500 : 818,
            duration: 1000,
            ease: "Quad.easeOut",
            onComplete: () => this.movePowerMarker(!up)
        });
    }

    setPower() {
        if(!this.choosingPower) {
            return;
        }

        this.choosingPower = false;
        this.powerTween.remove();
        this.powerSound?.stop();
        this.power = (818 - this.powerMarker.y) / this.powerGauge.height;
        this.nextPress = "throwSnowball";
    }

    throwSnowball(x, y) {
        const { power } = this;
        this.nextPress = null;
        this.powerMarker.y = 818;
        this.playSound("throwSnowball", 1, 60);
        this.snowballs--;
        this.snowballsLeft[this.snowballs].alpha = 0.15;

        const angle = Phaser.Math.Clamp(1 - (y - HIGHEST_AIM) / (HEIGHT - HIGHEST_AIM), 0, 1);
        const endY = angle === 1 ? HEIGHT - power * 620 : y + 600 - power * 600;
        const path = new Phaser.Curves.QuadraticBezier(
            new Phaser.Math.Vector2(WIDTH - x, HEIGHT),
            new Phaser.Math.Vector2(x, y - angle * (HEIGHT - power * 720)),
            new Phaser.Math.Vector2(x, endY)
        );
        const endScale = 1.2 - power * angle;
        const snowball = this.addSnowball(this.snowballLayer, WIDTH - x, HEIGHT, BALL_SCALE);
        this.container.moveAbove(this.snowballLayer, this.player);
        this.snowball = snowball;
        this.snowballPassed = false;
        this.throwTween = this.scene.tweens.addCounter({
            from: 0,
            to: 1,
            duration: this.flightTime(angle),
            ease: "Quad.easeOut",
            onUpdate: (tween) => {
                const progress = tween.getValue();
                const point = path.getPoint(progress);
                snowball.setPosition(point.x, point.y);
                this.checkHit(BALL_SCALE + (endScale - BALL_SCALE) * progress);
            },
            onComplete: () => this.missThrow("snowHit", 60)
        });
    }

    flightTime(angle) {
        const { power } = this;
        if(power >= 0.75 && angle >= 0.75 || power <= 0.5 && angle >= 0.5) {
            return 1000;
        }

        return power >= 0.5 && angle <= 0.5 ? 500 : 750;
    }

    checkHit(ballScale) {
        const { player, snowball } = this;
        snowball.setScale(ballScale / BALL_SCALE);
        if(this.snowballPassed || ballScale > LEVELS[this.level].scale * 1.11) {
            return;
        }

        const { x, y } = this.spotOnPlayer(snowball);
        if(TARGET.contains(x, y)) {
            this.throwTween.remove();
            this.hitTarget();

            return;
        }

        if(BODY.contains(x, y)) {
            this.throwTween.remove();
            this.showFace(Math.random() < 0.5 ? "hurt" : "dizzy");
            this.missThrow("penguinHit", 80);

            return;
        }

        this.snowballPassed = true;
        this.container.moveAbove(player, this.snowballLayer);
    }

    spotOnPlayer(snowball) {
        const { player } = this;

        return { x: (snowball.x - player.x) / player.scaleX, y: (snowball.y - player.y) / player.scaleY };
    }

    showFace(face) {
        const { length, pose } = FACES[face];
        const { level } = this;
        this.goto(this.boy, pose + level + 1);
        this.scene.time.delayedCall(length * 1000 / 24, () => {
            if(!this.targetHit && this.level === level) {
                this.goto(this.boy, level + 1);
            }
        });
    }

    missThrow(sound, volume) {
        const { snowball } = this;
        snowball.setAngle(Math.random() * 360);
        this.playSound(sound, 1, volume);
        this.play(snowball, 3, () => snowball.destroy());
        this.nextPress = "startPower";
        this.checkGame();
    }

    hitTarget() {
        const { player, snowball } = this;
        const { scale } = LEVELS[this.level];
        this.targetHit = true;
        this.walkTween.remove();
        this.goto(snowball, 2);
        snowball.setAngle(Math.random() * 360).setScale(scale / BALL_SCALE);
        this.playSound("targetHit", 1, 80);
        this.goto(this.boy, 4);
        if(this.level === LEVELS.length - 1) {
            this.playSound("success", 1, 60);
        }

        const slide = this.scene.tweens.add({
            targets: snowball,
            y: player.y + TARGET.bottom * player.scaleY + 20,
            delay: 1000,
            duration: 2000,
            onUpdate: () => {
                const { x, y } = this.spotOnPlayer(snowball);
                if(!TARGET.contains(x, y)) {
                    slide.remove();
                    this.dropSnowball();
                }
            }
        });
    }

    dropSnowball() {
        const { player, snowball } = this;
        this.scene.tweens.add({
            targets: snowball,
            alpha: 0,
            y: player.y + 220 * player.scaleY,
            duration: 2000,
            ease: "Expo.easeOut",
            onComplete: () => this.nextLevel()
        });
    }

    nextLevel() {
        const { player } = this;
        this.snowball.destroy();
        if(this.level === LEVELS.length - 1) {
            this.finish(WIN_LINE);
            return;
        }

        if(!this.checkGame()) {
            return;
        }

        this.level++;
        this.targetHit = false;
        const { y, scale, width } = LEVELS[this.level];
        player.setPosition(width / 2 + 40, y).setScale(scale / 1.1);
        this.goto(this.boy, this.level + 1);
        this.nextPress = "startPower";
        this.walk();
    }

    checkGame() {
        if(this.snowballs > 0) {
            return true;
        }

        this.finish(LOSE_LINE);

        return false;
    }

    finish(line) {
        const { game } = this;
        this.nextPress = null;
        this.walkTween.remove();
        this.state.gameLine = line;
        game.mapOn = true;
        game.goToRoom("dock", -1280);
        if(line === LOSE_LINE) {
            this.playSound("lose", 1, 60);
        }
    }
}
