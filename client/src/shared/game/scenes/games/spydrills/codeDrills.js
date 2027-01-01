import Phaser from "phaser";
import drillLayouts from "../../../gamedata/games/spydrills/drillLayouts.json";
import { Drill, createNumbers } from "./drill.js";

const CODE_LENGTH = 4;

export class CodeBreak extends Drill {
    createPuzzle() {
        return { code: createNumbers(CODE_LENGTH, 4).map((number) => number + 2) };
    }

    showInstructions() {
        this.status = this.stage.child("board.status_txt");
        this.message = this.attach("message_start");
        this.message.child("startBtn").onRelease = () => this.startGame();
    }

    startGame() {
        this.message.remove();
        this.playSound("click");
        this.playSound("engage");

        this.line = 0;
        this.checking = false;
        this.statusTimer = null;
        this.code = this.puzzle.code;

        this.hiddenCode = [];
        for(let i = 0; i < CODE_LENGTH; i++) {
            this.hiddenCode.push(this.attach("master_color", 30, getSymbolY(i)));
        }

        this.lines = [];
        for(let i = 0; i < 7; i++) {
            this.lines.push(this.createLine(i));
        }

        for(let i = 0; i < this.lines.length; i++) {
            setBrightness(this.lines[i], i === 0 ? 1 : 0.8 - i * 0.1);
        }

        this.highlight = this.attach("highlight", 60, 30);
        this.highlight.child("check_btn").onRelease = () => this.startCheck();
    }

    createLine(lineIndex) {
        const line = [];
        for(let i = 0; i < CODE_LENGTH; i++) {
            const clip = this.attach("color_select", 90 + 60 * lineIndex, getSymbolY(i));
            clip.onRelease = () => this.changeSymbol(clip, lineIndex);
            line.push(clip);
        }

        return line;
    }

    changeSymbol(clip, lineIndex) {
        if(this.checking || lineIndex !== this.line) {
            return;
        }

        clip.child("indicator").gotoAndStop(1);
        clip.gotoAndStop(clip.frame === 5 ? 2 : clip.frame + 1);
        if(findFirstEmpty(this.lines[this.line]) === CODE_LENGTH) {
            this.highlight.gotoAndStop("flash");
        }
    }

    startCheck() {
        if(this.checking) {
            return;
        }

        this.checking = true;
        this.playSound("check");
        this.setStatus("SCANNING...");
        this.highlight.gotoAndStop("norm");
        this.after(1000, () => this.checkLine());
    }

    checkLine() {
        const line = this.lines[this.line];
        const firstEmpty = findFirstEmpty(line);
        for(let i = 0; i < firstEmpty; i++) {
            line[i].child("indicator").gotoAndStop(line[i].frame === this.code[i] ? 2 : 4);
        }

        if(firstEmpty < CODE_LENGTH) {
            this.askForSymbols(line, firstEmpty);
            return;
        }

        this.moves.push(line.map((clip) => clip.frame));
        if(this.countRightSpots(line) === CODE_LENGTH) {
            this.unlock();
            return;
        }

        this.markWrongSpots(line);
        this.goToNextLine();
    }

    countRightSpots(line) {
        let count = 0;
        for(let i = 0; i < CODE_LENGTH; i++) {
            if(line[i].frame === this.code[i]) {
                count++;
            }
        }

        return count;
    }

    askForSymbols(line, firstEmpty) {
        this.playSound("error");
        this.showStatus("ERROR", 1800);
        for(let i = firstEmpty; i < CODE_LENGTH; i++) {
            line[i].child("indicator").gotoAndStop("flash");
        }

        this.checking = false;
    }

    markWrongSpots(line) {
        const missed = [];
        for(let i = 0; i < CODE_LENGTH; i++) {
            if(line[i].frame !== this.code[i]) {
                missed.push(this.code[i]);
            }
        }

        for(let i = 0; i < CODE_LENGTH; i++) {
            const missedIndex = missed.indexOf(line[i].frame);
            if(line[i].frame !== this.code[i] && missedIndex !== -1) {
                missed.splice(missedIndex, 1);
                line[i].child("indicator").gotoAndStop(3);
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
        for(let i = this.line; i < this.lines.length; i++) {
            const step = i - this.line;
            setBrightness(this.lines[i], step === 0 ? 1 : 0.7 - step * 0.1);
        }

        this.tween(this.highlight, { x: this.highlight.x + 60 }, 0.6, Phaser.Math.Easing.Expo.Out, null);
        this.checking = false;
    }

    setStatus(text) {
        if(this.statusTimer != null) {
            this.statusTimer.stopped = true;
            this.statusTimer = null;
        }

        this.status.setText(text);
    }

    showStatus(text, time) {
        this.setStatus(text);
        this.statusTimer = this.after(time, () => this.setStatus("ENTER SYMBOLS"));
    }

    unlock() {
        this.setStatus("CODE CONFIRMED");
        for(let i = 0; i < this.lines.length; i++) {
            setBrightness(this.lines[i], i === this.line ? 1 : 0.3);
        }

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

function findFirstEmpty(line) {
    for(let i = 0; i < line.length; i++) {
        if(line[i].frame === 1) {
            return i;
        }
    }

    return line.length;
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
    createPuzzle() {
        return { matches: createNumbers(ROUNDS, CARDS) };
    }

    showInstructions() {
        this.round = 0;
        this.instructions = this.attach("lib_screen_instruction");
        this.attach("lib_btn_engage_holder", 315, 232.4, this.instructions).child("button").onRelease = () => this.startGame();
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
        const match = this.puzzle.matches[this.round - 1];
        this.showMaster(master);
        this.cards = [];
        for(let i = 0; i < CARDS; i++) {
            const shape = i === match ? master : Phaser.Utils.Array.GetRandom(wrongShapes);
            this.cards.push(this.createCard(i, shape, i === match));
        }
    }

    showMaster(name) {
        const card = this.attach("lib_flipcard_anim", 357, 1, this.board);
        const shape = this.attach(`lib_${name}_shape`, 0, 0, card);
        shape.gotoAndStop(17);
        shape.setPosition((card.width - shape.width) / 2 - (name === "isosceles" ? 10 : 0), (card.height - shape.height) / 2 + 30);
        shape.setScale(shape.scaleX * 2.3, shape.scaleY * 2.3);
    }

    createCard(index, name, isMatch) {
        const clip = this.attach("lib_flipcard_anim", index % 5 * 63 + 19, index % 4 * 63 + 24, this.board);
        const color = Phaser.Display.Color.HexStringToColor(Phaser.Utils.Array.GetRandom(drillLayouts.codeDecrypt.colors)).color;
        const shape = this.attach(`lib_${name}_shape`, 0, 0, clip);
        shape.setPosition((clip.width - shape.width) / 2, (clip.height - shape.height) / 2);
        shape.setTint(color);

        const card = { clip: clip, shape: shape, color: color, isMatch: isMatch };
        clip.onPress = () => this.pressCard(card);

        return card;
    }

    pressCard(card) {
        if(!this.picking) {
            return;
        }

        this.picking = false;
        this.moves.push(this.cards.indexOf(card));
        if(!card.isMatch) {
            this.fail();
            return;
        }

        this.playSound("explosion", { volume: 2 });
        this.matchedShape = card.shape;
        card.shape.gotoAndPlay(18);
        explode(this, card.clip.x + 30, card.clip.y + 55, { lines: 30, speed: 40, speedSpread: 0, spin: 0, color: card.color, fade: 0.1 });
        if(this.round === ROUNDS) {
            this.succeed();
        }
    }

    update() {
        if(this.cards == null) {
            return;
        }

        for(const card of this.cards) {
            const inner = card.shape.child("inner");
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
    if(round < 5) {
        return drillLayouts.codeDecrypt.easyShapes;
    }

    return round < 8 ? drillLayouts.codeDecrypt.mediumShapes : drillLayouts.codeDecrypt.hardShapes;
}

function getWrongShapes(shapes, master) {
    const masterIndex = shapes.indexOf(master);
    const wrongShapes = [];
    for(let i = 0; i < shapes.length; i++) {
        if(i !== masterIndex && i !== masterIndex + 1) {
            wrongShapes.push(shapes[i]);
        }
    }

    return wrongShapes;
}

function createExplosionLine(drill, explosion, direction, settings) {
    const clip = drill.attach("explosionLine", Math.random() * 10 * Math.cos(direction), Math.random() * 10 * Math.sin(direction), explosion);
    clip.angle = direction * 180 / Math.PI;
    clip.setTint(settings.color);

    return { clip: clip, direction: direction, spin: settings.spin === 0 ? 0 : settings.spin + Math.random() * 60 };
}

function explode(drill, x, y, settings) {
    const explosion = drill.stage.createEmpty("explosion", drill.stage.nextLayer);
    explosion.setPosition(x, y);
    const lines = [];
    for(let i = 0; i < settings.lines; i++) {
        const direction = 360 / settings.lines * i + Math.random() * 20 - 10;
        lines.push(createExplosionLine(drill, explosion, direction, settings));
    }

    explosion.onEnterFrame = () => {
        for(const line of lines) {
            const distance = settings.speed + Math.floor(Math.random() * settings.speedSpread);
            line.clip.x += distance * Math.cos(line.direction);
            line.clip.y += distance * Math.sin(line.direction);
            line.clip.angle += line.spin;
        }

        explosion.alpha -= settings.fade;
        if(explosion.alpha <= 0) {
            explosion.remove();
        }
    };
}
