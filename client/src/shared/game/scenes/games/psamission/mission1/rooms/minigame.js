import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";

export class MinigameRoom extends MissionRoom {
    create() {
        this.shooting = false;
        this.shots = 0;
        this.wind = 3;
        this.windStrength = 0;
        this.windAccel = 0;
        this.xMove = 0;
        this.gravity = 14;
        this.shootSpeed = -50;
        this.saved = 0;
        this.perserverX = 0;
        this.perserverY = 200;
        this.perserverFrame = 1;
        this.dragging = false;
        this.finalFrame = 0;

        // minigameBackground
        this.add.image(-932, -35, "minigameBackground");

        // flag
        this.flag = this.add.sprite(1140, 306, "flag/0001");

        // waves
        this.addLoop(517, 208, "waves1", 26);
        this.addLoop(571, 181, "waves2", 26);
        this.addLoop(571, 181, "waves3", 26);

        // bergHit
        this.add.sprite(576, 156, "bergHit/0001");
        this.bergHitArea = this.add.image(576, 156, "bergAreaHit");
        this.bergHitArea.alpha = 0.001;

        // penguins
        const penguin1 = this.add.sprite(624, 149, "penguin1/0001");
        const penguin2 = this.add.sprite(573, 146, "penguin2/0001");
        const penguin3 = this.add.sprite(652, 145, "penguin3/0001");
        const penguin4 = this.add.sprite(682, 146, "penguin4/0001");
        const penguin5 = this.add.sprite(739, 148, "penguin5/0001");
        const penguin6 = this.add.sprite(804, 146, "penguin6/0001");
        const penguin7 = this.add.sprite(240, 140, "penguin7/0001");

        // perserver
        this.perserver = this.add.sprite(612, 766, "perserver/0001");

        // perservHit
        this.perservHit = this.add.image(744, 848, "perserverHit");
        this.perservHit.alpha = 0.001;

        // gun
        this.gun = this.addContainer(755, 920);
        this.target = this.gun;

        // cannon
        this.cannon = this.add.sprite(-177, -352, "cannon2/0001");

        this.target = null;

        // aimButtons
        this.addAimButton(603, "aimCenterHit", 1, 0);
        this.addAimButton(907, "aimRightHit", 0.986, 0.162);
        this.addAimButton(1211, "aimFarRightHit", 0.951, 0.306);
        this.addAimButton(299, "aimLeftHit", -0.986, 0.162);
        this.addAimButton(-5, "aimFarLeftHit", -0.951, 0.306);

        // rescued
        const rescued06 = this.add.sprite(1096, 437, "rescued06/0001");
        const rescued07 = this.add.sprite(821, 405, "rescued07/0001");
        const rescued04 = this.add.sprite(144, 439, "rescued04/0001");
        const rescued02 = this.add.sprite(972, 465, "rescued02/0001");
        const rescued03 = this.add.sprite(1133, 508, "rescued03/0001");
        const rescued01 = this.add.sprite(1306, 502, "rescued01/0001");
        const rescued05 = this.add.sprite(920, 500, "rescued05/0001");

        // windArrow
        this.windArrow = this.add.image(79, 786, "windArrow");

        // windStr
        this.windStr = this.addText(194, 799, "", { font: "CCComicrazyBold", size: 36, align: "center", width: 107 });

        // windText
        const windText = this.addText(149, 741, "Wind", { font: "CCComicrazyBold", size: 40, color: "#ffffff" });
        windText.setStroke("#000000", 6);

        // savedNum
        this.savedNum = this.addText(1261, 804, "0", { font: "CCComicrazyBold", size: 32, align: "right", width: 95 });

        // savedIcon
        this.add.image(1355, 806, "savedIcon");

        // savedText
        const savedText = this.addText(849, 740, "Saved", { font: "CCComicrazyBold", size: 40, color: "#ffffff", align: "right", width: 580 });
        savedText.setStroke("#000000", 6);

        // crosshair
        this.crosshair = this.add.sprite(656, 120, "crosshair/0001");

        // helpBubble
        const helpBubble = this.add.sprite(534, 25, "helpBubble/0001");

        // helpText
        const helpText = this.addText(551, 50, "Help! Help!", { font: "CCComicrazy", size: 28, color: "#003366", align: "center", width: 311 });

        // gameHint
        this.gameHint = this.add.sprite(262, 244, "gameHint/0001");

        const gameHintIdle = this.add.image(680, 444, "gameHintButton");
        const gameHintButton = this.addHoverButton("gameHintButton", [680, 444]);

        // Creating animations starts here
        this.createAnimation("flag/0001", 16);
        this.createAnimation("flag/0002", 16);
        this.createAnimation("flag/0003", 16);
        this.createAnimation("flag/0004", 16);
        this.createAnimation("penguin1/0001", 82);
        this.createSequence("penguin1", 2, 85);
        this.createSequence("penguin2", 2, 85);
        this.createAnimation("penguin3/0001", 79);
        this.createSequence("penguin3", 2, 85);
        this.createSequence("penguin4", 2, 85);
        this.createAnimation("penguin5/0001", 72);
        this.createSequence("penguin5", 2, 85);
        this.createSequence("penguin6", 2, 85);
        this.createAnimation("penguin7/0001", 91);
        this.createSequence("penguin7", 2, 85);
        this.createAnimation("perserver/0001", 10);
        this.createAnimation("perserver/0022", 10);
        this.createAnimation("helpBubble", 82, 0);
        this.createAnimation("gameHint/0002", 13);
        this.createSequence("cannon2", 2, 6, { rewind: true });
        // Creating animations ends here

        this.goto(penguin1, 1);
        this.goto(penguin3, 1);
        this.goto(penguin5, 1);
        this.goto(penguin7, 1);
        helpBubble.play("minigame/helpBubble");

        this.penguins = [
            { sprite: penguin1, icon: rescued06, hit: { x: 644.2, y: 107.2, width: 39.9, height: 110.5 } },
            { sprite: penguin2, icon: rescued07, hit: { x: 607.9, y: 107.4, width: 37, height: 108.4 } },
            { sprite: penguin3, icon: rescued02, hit: { x: 683.7, y: 107.3, width: 41.3, height: 109.8 } },
            { sprite: penguin4, icon: rescued05, hit: { x: 725.3, y: 107.3, width: 38.6, height: 109.8 } },
            { sprite: penguin5, icon: rescued03, hit: { x: 763.4, y: 107.4, width: 38.1, height: 110.2 } },
            { sprite: penguin6, icon: rescued01, hit: { x: 800.5, y: 107.3, width: 41.6, height: 109.8 } },
            { sprite: penguin7, icon: rescued04, hit: { x: 571.6, y: 107.9, width: 36.7, height: 106.8 } }
        ];
        this.showOnFrames(helpBubble, helpText, 21, 81);
        this.showOnFrames(this.gameHint, gameHintIdle, 2);
        this.showOnFrames(this.gameHint, gameHintButton, 2);

        // All interactive events start here
        gameHintButton.on("pointerup", () => {
            this.goto(this.gameHint, 1);
            this.shots++;
        });
        // All interactive events end here

        this.resetPerserver();
    }

    addAimButton(x, frame, cos, sin) {
        const hit = this.addHitArea(x, 80, frame, false);
        const flip = Math.sign(cos);
        hit.on("pointerover", (pointer) => {
            this.gun.scaleX = flip;
            this.gun.rotation = Math.atan2(sin / flip, cos / flip);
            this.dragging = true;
            this.moveCrosshair(pointer);
            this.scene.input.setDefaultCursor("none");
        });

        hit.on("pointerout", () => {
            this.dragging = false;
            this.scene.input.setDefaultCursor("default");
        });

        hit.on("pointerdown", (pointer) => this.pullTrigger(pointer));
    }

    moveCrosshair(pointer) {
        this.crosshair.setPosition(pointer.x - 59, pointer.y - 59);
    }

    pullTrigger(pointer) {
        if(this.shooting) {
            return;
        }

        this.playSound("cannon");
        this.perserverFrame = 1;
        this.perserverPlaying = true;
        this.shootSpeed = -114;
        this.xMove = Math.round((pointer.x / 2 - 377.55) / 11);
        this.windAccel = this.wind;
        this.play(this.cannon, 2);
        this.shooting = true;
    }

    resetPerserver() {
        this.setPerserverFrame(1);
        this.newWind();
        this.perserverPlaying = false;
        this.perserverX = 0;
        this.perserverY = 200;
        this.placePerserver();
    }

    setPerserverFrame(frame) {
        this.perserverFrame = frame;
        this.goto(this.perserver, frame);
        this.perservHit.visible = frame >= 11 && frame <= 13;
    }

    runPerserverScript(frame) {
        if([21, 31, 32].includes(frame)) {
            this.resetPerserver();
            return;
        }

        if(frame === 12) {
            this.shootSpeed = 0;
            this.windAccel = 0;
            this.xMove /= 30;
            this.gravity = 0;
            this.playSound("splash", 1, 15);
        }

        if(frame === 22) {
            this.shootSpeed = 0;
            this.windAccel = 0;
            this.xMove = 0;
            this.gravity = 0;
        }
    }

    newWind() {
        this.windStrength = Math.round(Math.random() * 180 - 90);
        this.wind = this.windStrength / 30;
        this.gravity = 14;
        this.shooting = false;
        this.shots++;
        if(this.windStrength > 49) {
            this.showWind(2, 2);
        }

        if(this.windStrength > 0 && this.windStrength < 50) {
            this.showWind(2, 4);
        }

        if(this.windStrength < 0 && this.windStrength > -49) {
            this.showWind(1, 3);
        }

        if(this.windStrength < -50) {
            this.showWind(1, 1);
        }

        if(this.windStrength === 0) {
            this.showWind(3, 5);
        }
    }

    showWind(windFrame, flagFrame) {
        this.goto(this.flag, flagFrame);
        this.windArrow.visible = windFrame !== 3;
        this.windArrow.scaleX = windFrame === 2 ? -1 : 1;
        this.windArrow.x = windFrame === 2 ? 339 : 79;
        this.windStr.x = [194, 124, 170][windFrame - 1];
    }

    placePerserver() {
        const offsetX = this.perserverX * 2;
        const offsetY = (this.perserverY - 200) * 2;
        this.perserver.setPosition(612 + offsetX, 766 + offsetY);
        this.perservHit.setPosition(744 + offsetX, 848 + offsetY);
    }

    enter() {
        this.game.fixedRoom = true;
        this.game.scrollable = false;
        this.game.invOn = false;
        this.game.shell.map.setVisible(false);
    }

    tick() {
        this.tickPerserver();
        if(this.dragging) {
            this.moveCrosshair(this.scene.input.activePointer);
        }

        if(this.shots === 5 && this.saved === 0 && currentFrame(this.gameHint) !== 2) {
            this.goto(this.gameHint, 2);
        }

        this.windStr.setText(String(Math.abs(this.windStrength)));
        this.savedNum.setText(String(this.saved));
        if(this.saved >= 7) {
            this.shooting = true;
            this.tickFinal();
        }
    }

    tickPerserver() {
        if(this.perserverPlaying) {
            this.setPerserverFrame(this.perserverFrame + 1);
        }

        const frame = this.perserverFrame;
        this.movePerserver();
        this.checkRescues();
        this.runPerserverScript(frame);
        if(this.perserverFrame !== frame && this.perserverPlaying) {
            this.runPerserverScript(this.perserverFrame);
        }
    }

    movePerserver() {
        if(this.shooting) {
            this.shootSpeed += this.gravity;
            this.perserverY += this.shootSpeed;
            this.xMove += this.windAccel;
            this.perserverX += this.xMove;
            this.windAccel *= 1.1;
            this.placePerserver();
        }

        if(this.perservHit.visible && overlaps(this.perservHit, this.bergHitArea)) {
            this.setPerserverFrame(22);
        }
    }

    checkRescues() {
        for(const penguin of this.penguins) {
            const frame = currentFrame(penguin.sprite);
            if(!this.perservHit.visible || frame > 84 || !overlaps(this.perservHit, penguin.hit)) {
                continue;
            }

            this.saved++;
            this.setPerserverFrame(32);
            this.rescue(penguin, frame);
        }
    }

    rescue(penguin, frame) {
        if(frame !== 1) {
            return;
        }

        this.play(penguin.sprite, 2, () => this.nextFrame(penguin.icon));
    }

    tickFinal() {
        this.finalFrame++;
        if(this.finalFrame !== 113) {
            return;
        }

        this.scene.input.setDefaultCursor("default");
        this.state.spySavedPenguins = true;
        this.game.shell.map.setVisible(true);
        this.game.goToRoom("iceberg");
    }
}

function overlaps(hit, rect) {
    return hit.x < rect.x + rect.width && rect.x < hit.x + hit.width && hit.y < rect.y + rect.height && rect.y < hit.y + hit.height;
}
