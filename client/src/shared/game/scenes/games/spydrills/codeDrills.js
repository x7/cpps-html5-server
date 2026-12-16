import Phaser from "phaser";
import drillData from "../../../gamedata/games/spydrills/drills.json";
import { Drill } from "./drill.js";

const CODE_LENGTH = 4;

export class CodeBreak extends Drill {
    showInstructions() {
        this.status = this.stage.child("board.status_txt");
        this.message = this.attach("message_start");
        this.message.child("startBtn").onRelease = () => this.startGame();
    }

    skipInstructions() {
        this.startGame();
    }

    startGame() {
        this.message.remove();
        this.playSound("click");
        this.playSound("engage");

        this.line = 0;
        this.checking = false;
        this.code = Array.from({ length: CODE_LENGTH }, () => Phaser.Math.Between(2, 5));
        this.hiddenCode = this.code.map((symbol, index) => this.attach("master_color", 30, getSymbolY(index)));
        this.lines = Array.from({ length: 7 }, (line, index) => this.createLine(index));
        this.lines.forEach((line, index) => setBrightness(line, index === 0 ? 1 : 0.8 - index * 0.1));

        this.highlight = this.attach("highlight", 60, 30);
        this.highlight.child("check_btn").onRelease = () => this.startCheck();
    }

    createLine(lineIndex) {
        return Array.from({ length: CODE_LENGTH }, (symbol, index) => {
            const clip = this.attach("color_select", 90 + 60 * lineIndex, getSymbolY(index));
            clip.onRelease = () => this.changeSymbol(clip, lineIndex);

            return clip;
        });
    }

    changeSymbol(clip, lineIndex) {
        if(this.checking || lineIndex !== this.line) {
            return;
        }

        clip.child("indicator").gotoAndStop(1);
        clip.gotoAndStop(clip.frame === 5 ? 2 : clip.frame + 1);
        if(this.lines[this.line].every(({ frame }) => frame > 1)) {
            this.highlight.gotoAndStop("flash");
        }
    }

    startCheck() {
        if(this.checking) {
            return;
        }

        this.checking = true;
        this.playSound("check");
        this.status.setText("SCANNING...");
        this.highlight.gotoAndStop("norm");
        this.after(1000, () => this.checkLine());
    }

    checkLine() {
        const line = this.lines[this.line];
        const firstEmpty = line.findIndex((clip) => clip.frame === 1);
        this.markSymbols(firstEmpty === -1 ? line : line.slice(0, firstEmpty));
        if(firstEmpty !== -1) {
            this.askForSymbols(line.slice(firstEmpty));
            return;
        }

        if(line.every((clip, index) => clip.frame === this.code[index])) {
            this.unlock();
            return;
        }

        this.markWrongSpots(line);
        this.goToNextLine();
    }

    markSymbols(clips) {
        clips.forEach((clip, index) => {
            const isCorrect = clip.frame === this.code[index];
            clip.child("indicator").gotoAndStop(isCorrect ? 2 : 4);
        });
    }

    askForSymbols(clips) {
        this.playSound("error");
        this.showStatus("ERROR", 1800);
        for(const clip of clips) {
            clip.child("indicator").gotoAndStop("flash");
        }

        this.checking = false;
    }

    markWrongSpots(line) {
        const missed = this.code.filter((symbol, index) => symbol !== line[index].frame);
        for(const clip of line.filter((symbol, index) => symbol.frame !== this.code[index])) {
            const index = missed.indexOf(clip.frame);
            if(index !== -1) {
                missed.splice(index, 1);
                clip.child("indicator").gotoAndStop(3);
            }
        }
    }

    goToNextLine() {
        this.showStatus("INCORRECT CODE", 1200);
        setBrightness(this.lines[this.line], 0.8);
        this.line++;
        if(this.line === this.lines.length) {
            this.after(600, () => this.fail());
            return;
        }

        this.playSound("fail");
        this.lines.slice(this.line).forEach((line, index) => setBrightness(line, index === 0 ? 1 : 0.7 - index * 0.1));
        this.tween(this.highlight, { x: this.highlight.x + 60 }, 0.6);
        this.checking = false;
    }

    showStatus(text, time) {
        this.status.setText(text);
        this.after(time, () => this.status.setText("ENTER SYMBOLS"));
    }

    unlock() {
        this.status.setText("CODE CONFIRMED");
        this.lines.forEach((line, index) => setBrightness(line, index === this.line ? 1 : 0.3));
        this.revealSymbol(0);
    }

    revealSymbol(index) {
        if(index === CODE_LENGTH) {
            this.succeed();
            return;
        }

        explode(this, 30, getSymbolY(index), { lines: 100, speed: 10, speedSpread: 15, spin: 50, color: 0x00cafd, fade: 0.15 });
        this.hiddenCode[index].remove();
        this.attach("color_select", 30, getSymbolY(index)).gotoAndStop(this.code[index]);
        this.playSound("pop");
        this.after(5 * this.tickTime, () => this.revealSymbol(index + 1));
    }
}

function getSymbolY(index) {
    return 60 + 50 * index;
}

function setBrightness(line, brightness) {
    for(const clip of line) {
        clip.setColorTransform([brightness, brightness, brightness, 1, 0, 0, 0, 0]);
    }
}

const ROUNDS = 10;
const ROUND_TIME = 6000;
const CARDS = 20;

export class CodeDecrypt extends Drill {
    showInstructions() {
        this.round = 0;
        this.instructions = this.attach("lib_screen_instruction");
        this.attach("lib_btn_engage_holder", 315, 232.4, this.instructions).child("button").onRelease = () => this.startGame();
    }

    skipInstructions() {
        this.startGame();
    }

    startGame() {
        this.instructions.remove();
        this.progress = this.attach("ProgressBar", 240, 20);
        for(let round = 1; round <= ROUNDS; round++) {
            this.progress.child(`progress${round}`).visible = false;
        }

        this.startRound();
    }

    startRound() {
        this.round++;
        this.timeLeft = ROUND_TIME;
        this.picking = true;
        this.board?.remove();
        this.board = this.stage.createEmpty("board", this.stage.nextLayer);
        this.board.setPosition(0, 15);
        this.playSound("loadLevel", { volume: 3 });

        const shapes = getShapes(this.round);
        const master = Phaser.Utils.Array.GetRandom(shapes);
        const wrongShapes = getWrongShapes(shapes, master);
        const match = Math.floor(Math.random() * CARDS);
        this.showMaster(master);
        this.cards = Array.from({ length: CARDS }, (card, index) => {
            const shape = index === match ? master : Phaser.Utils.Array.GetRandom(wrongShapes);

            return this.createCard(index, shape, index === match);
        });
    }

    showMaster(name) {
        const card = this.attach("lib_flipcard_anim", 357, 1, this.board);
        const { width, height } = card;
        const shape = this.attach(`lib_${name}_shape`, 0, 0, card);
        shape.gotoAndStop(17);
        shape.setPosition((width - shape.width) / 2 - (name === "isosceles" ? 10 : 0), (height - shape.height) / 2 + 30);
        shape.setScale(shape.scaleX * 2.3, shape.scaleY * 2.3);
    }

    createCard(index, name, isMatch) {
        const card = this.attach("lib_flipcard_anim", index % 5 * 63 + 19, index % 4 * 63 + 24, this.board);
        const { width, height } = card;
        const { color } = Phaser.Display.Color.HexStringToColor(Phaser.Utils.Array.GetRandom(drillData.codeDecrypt.colors));
        const shape = this.attach(`lib_${name}_shape`, 0, 0, card);
        shape.setPosition((width - shape.width) / 2, (height - shape.height) / 2);
        shape.setTint(color);
        card.onPress = () => this.pressCard({ card: card, shape: shape, color: color, isMatch: isMatch });

        return { card: card, shape: shape };
    }

    pressCard({ card, shape, color, isMatch }) {
        if(!this.picking) {
            return;
        }

        this.picking = false;
        if(!isMatch) {
            this.fail();
            return;
        }

        this.playSound("explosion", { volume: 2 });
        this.matchedShape = shape;
        // the rest of the shape's frames are its explosion
        shape.gotoAndPlay(18);
        explode(this, card.x + 30, card.y + 55, { lines: 30, speed: 40, color: color, fade: 0.1 });
        if(this.round === ROUNDS) {
            this.succeed();
        }
    }

    update() {
        if(this.cards == null) {
            return;
        }

        for(const { shape } of this.cards) {
            const inner = shape.child("inner");
            if(inner != null) {
                inner.angle += 45 * this.tickTime / 1000;
            }
        }

        if(!this.picking) {
            this.finishExplosion();
            return;
        }

        this.timeLeft -= this.tickTime;
        this.drawClock(this.stage.child("clock.clockSweep"), 144, (1 - this.timeLeft / ROUND_TIME) * 144);
        if(this.timeLeft <= 0) {
            this.fail();
        }
    }

    finishExplosion() {
        if(this.matchedShape.frame === this.matchedShape.totalFrames) {
            this.progress.child(`progress${this.round}`).visible = true;
            this.startRound();
        }
    }
}

function getShapes(round) {
    const { easyShapes, mediumShapes, hardShapes } = drillData.codeDecrypt;
    if(round < 5) {
        return easyShapes;
    }

    return round < 8 ? mediumShapes : hardShapes;
}

// the original leaves one more shape out, unless the right one is the last of its list
function getWrongShapes(shapes, master) {
    return shapes.filter((shape) => shape !== master).filter((shape, index) => index !== shapes.indexOf(master));
}

// lines flying away from a point, used by both drills
function explode(drill, x, y, { lines, speed, speedSpread = 0, spin = 0, color, fade }) {
    const explosion = drill.stage.createEmpty("explosion", drill.stage.nextLayer);
    explosion.setPosition(x, y);
    const parts = Array.from({ length: lines }, (part, index) => {
        const direction = 360 / lines * index + Math.random() * 20 - 10;
        const clip = drill.attach("explosionLine", Math.random() * 10 * Math.cos(direction), Math.random() * 10 * Math.sin(direction), explosion);
        clip.angle = direction * 180 / Math.PI;
        clip.setTint(color);

        return { clip: clip, direction: direction, spin: spin === 0 ? 0 : spin + Math.random() * 60 };
    });
    explosion.onEnterFrame = () => {
        for(const { clip, direction, spin: turn } of parts) {
            const distance = speed + Math.floor(Math.random() * speedSpread);
            clip.x += distance * Math.cos(direction);
            clip.y += distance * Math.sin(direction);
            clip.angle += turn;
        }

        explosion.alpha -= fade;
        if(explosion.alpha <= 0) {
            explosion.remove();
        }
    };
}
