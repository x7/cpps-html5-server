import Phaser from "phaser";
import drillLayouts from "../../../gamedata/games/spydrills/drillLayouts.json";
import { Drill, shuffle } from "./drill.js";

const { Elastic, Quadratic } = Phaser.Math.Easing;

const TUMBLERS_NEEDED = 10;
const TUMBLER_SPACE = 185;

export class Tumblers extends Drill {
    createPuzzle() {
        return { targets: drillLayouts.tumblers.map(pickTarget) };
    }

    showInstructions() {
        this.screen = this.stage.child("gameScreen");
        this.screen.visible = false;
        this.row = this.screen.child("playScreen");
        this.tumblers = [];
        for(let i = 0; i < drillLayouts.tumblers.length; i++) {
            this.tumblers.push(this.createTumbler(drillLayouts.tumblers[i], i));
        }

        this.stage.child("menuScreen.engageButton").onRelease = () => this.startGame();
    }

    createTumbler(settings, index) {
        const direction = settings.backwards === true ? -1 : 1;

        return {
            clip: this.attach("Tumbler", index * TUMBLER_SPACE, 0, this.row),
            speed: settings.speed * direction,
            direction: direction,
            changesSpeed: settings.changesSpeed === true,
            turnsAround: settings.turnsAround === true,
            target: this.puzzle.targets[index],
            angle: 0,
            margin: 25
        };
    }

    startGame() {
        this.stage.child("menuScreen").visible = false;
        this.screen.visible = true;
        this.playSound("angle_stable", { volume: 2 });
        this.current = 0;
        this.correct = 0;
        this.misses = 0;
        this.showLights("none");
        for(let light = 1; light <= TUMBLERS_NEEDED; light++) {
            this.screen.child(`progress.progress${light}`).visible = false;
        }

        this.angles = this.screen.child("angleHolder.transitionAngleHolder");
        this.tumblers[0].clip.setScale(2);
        this.screen.child("angleHolder.newTumblerSign").gotoAndPlay(2);
        this.startTumbler();
    }

    startTumbler() {
        const tumbler = this.tumblers[this.current];
        this.angles.child("angle").setText(String(tumbler.target));
        tumbler.clip.onPress = () => this.stopTumbler();
        this.turning = true;
    }

    showLights(shown) {
        const isCorrect = shown === "correct";
        const isWrong = shown === "wrong";
        this.screen.child("indicatorCorrect_tumbler").visible = isCorrect;
        this.screen.child("yesWires").visible = isCorrect;
        this.screen.child("yesTickMarks").visible = isCorrect;
        this.screen.child("angleHolder.yesAngleHolder").visible = isCorrect;
        this.screen.child("indicatorWrong_tumbler").visible = isWrong;
        this.screen.child("noWires").visible = isWrong;
        this.screen.child("noTickMarks").visible = isWrong;
        this.screen.child("angleHolder.noAngleHolder").visible = isWrong;
    }

    stopTumbler() {
        if(!this.turning) {
            return;
        }

        this.turning = false;
        const tumbler = this.tumblers[this.current];
        tumbler.clip.onPress = null;
        this.moves.push(tumbler.angle);
        const distance = Math.abs(tumbler.target - tumbler.angle);
        const isCorrect = Math.min(distance, 360 - distance) < tumbler.margin / 2;
        this.showLights(isCorrect ? "correct" : "wrong");
        this.countTumbler(isCorrect);
        if(this.correct === TUMBLERS_NEEDED) {
            this.succeed();
            return;
        }

        this.turnToTarget(tumbler, isCorrect ? 0.5 : 2);
    }

    countTumbler(isCorrect) {
        this.playSound(isCorrect ? "correct_angle" : "wrong_angle", { volume: 2 });
        if(isCorrect) {
            this.correct++;
            this.screen.child(`progress.progress${this.correct}`).visible = true;

            return;
        }

        this.misses++;
        this.screen.child("life.lifeLow").nextFrame();
        this.screen.child("life.lifeMid").nextFrame();
        this.screen.child("life.lifeFull").nextFrame();
    }

    turnToTarget(tumbler, seconds) {
        const clip = tumbler.clip;
        const end = getClosestTarget(tumbler.angle, tumbler.target);
        this.tween(clip.child("errorMargin.errorMarginCone"), { alpha: 0 }, seconds, Quadratic.Out, null);
        this.tween(clip, { angle: [tumbler.angle, end] }, seconds, Quadratic.Out, () => {
            if(this.misses === 3) {
                this.playSound("lose_game", { volume: 2 });
                this.fail();

                return;
            }

            this.showNextTumbler(clip);
        });
    }

    showNextTumbler(previous) {
        this.current++;
        const next = this.tumblers[this.current];
        this.tween(previous, { scaleX: 1, scaleY: 1 }, 1, Quadratic.Out, null);
        this.tween(next.clip, { scaleX: 2, scaleY: 2 }, 1, Quadratic.Out, null);
        this.showLights("none");
        this.playSound("angle_flip", { volume: 2, loops: 3 });

        const angles = [];
        for(let i = 0; i < 16; i++) {
            angles.push(i * 30 % 360);
        }

        this.shownAngles = shuffle(angles);
        this.angles.gotoAndPlay(2);
        this.tween(this.row, { x: this.row.x - TUMBLER_SPACE }, 2, Quadratic.Out, () => {
            this.playSound("angle_stable", { volume: 2 });
            this.screen.child("angleHolder.newTumblerSign").gotoAndPlay(2);
            this.angles.gotoAndStop(1);
            this.shrinkMargin(next);
            this.startTumbler();
        });
    }

    shrinkMargin(tumbler) {
        if(this.current === 5 || this.current === 9) {
            this.screen.child("tickMarks").nextFrame();
        }

        const size = getMarginSize(this.current);
        tumbler.margin = 25 - size * 5;
        tumbler.clip.child("errorMargin").gotoAndStop(size + 1);
    }

    update() {
        if(this.turning) {
            this.turnTumbler(this.tumblers[this.current]);
            if(this.isKeyDown("SPACE")) {
                this.stopTumbler();
            }

            return;
        }

        if(this.angles?.playing) {
            const shown = this.shownAngles[Math.floor(this.angles.frame / 3) - 1];
            this.angles.child("angle").setText(String(shown ?? ""));
        }
    }

    turnTumbler(tumbler) {
        const clip = tumbler.clip;
        clip.angle += tumbler.speed;
        if(clip.angle < 0 && tumbler.changesSpeed) {
            clip.angle += tumbler.speed / 2;
        }

        tumbler.angle = Math.round(clip.angle < 0 ? clip.angle + 360 : clip.angle);
        if(tumbler.turnsAround && (tumbler.angle > 350 || tumbler.angle < 10)) {
            tumbler.direction *= -1;
            tumbler.speed *= tumbler.direction;
        }
    }
}

function pickTarget(settings) {
    const step = settings.quarters === true ? 90 : 30;

    return Math.floor(Math.round(Math.random() * 360) / step) * step;
}

function getMarginSize(tumblerNumber) {
    if(tumblerNumber >= 10) {
        return 3;
    }

    if(tumblerNumber >= 7) {
        return 2;
    }

    return tumblerNumber >= 4 ? 1 : 0;
}

function getClosestTarget(angle, target) {
    if(target === 0 && angle >= 330) {
        return 360;
    }

    return target === 360 && angle <= 30 ? 0 : target;
}

const LOOPS = 3;
const HIT_ZONE = new Phaser.Geom.Rectangle(226.5, 20, 25, 87);
const BEAT_ZONE = new Phaser.Geom.Rectangle(237, 20, 6.25, 87);

export class RhythmLock extends Drill {
    createPuzzle() {
        const measures = [];
        for(let i = 0; i < LOOPS; i++) {
            measures.push(Phaser.Utils.Array.GetRandom(drillLayouts.rhythmLock.measures));
        }

        return { measures: measures };
    }

    showInstructions() {
        this.instructions = this.attach("lib_screen_instruction");
        this.attachEngageButton(this.instructions, () => this.startGame());

        this.stage.child("hitZone").visible = false;
        this.sight = this.stage.child("hitSight");
        this.flash = this.stage.child("borderFlash");
        this.flash.visible = false;
        this.loops = [];
        for(let i = 0; i < LOOPS; i++) {
            this.loops.push(this.createLoop(this.stage.child(`rhythmLoop${i}`), this.puzzle.measures[i]));
        }
    }

    createLoop(clip, measure) {
        const beatsPerMinute = 120 / clip.scaleX;
        const loop = {
            clip: clip,
            notes: [],
            playerNotes: [],
            speed: beatsPerMinute / 60 / 32 * 360 * this.tickTime / 1000,
            lastNote: null,
            stopped: false
        };
        for(let i = 0; i < measure.length; i++) {
            this.addNotes(loop, measure[i], i + 1);
        }

        return loop;
    }

    addNotes(loop, mark, place) {
        for(let part = 0; part < 4; part++) {
            const note = this.createNote(loop.clip, mark, place, part);
            if(mark !== "x") {
                continue;
            }

            loop.notes.push(note);
            if(note.isPlayers) {
                loop.playerNotes.push(note);
            }
        }
    }

    createNote(loopClip, mark, place, part) {
        const angle = -place * 360 / 32 - part * 90;
        const radians = angle * Math.PI / 180;
        const clip = this.attach("Note", 87.5 * Math.cos(radians), 87.5 * Math.sin(radians), loopClip);
        clip.angle = angle + 90;
        clip.visible = place < 8;

        const status = clip.child("noteStatus");
        const isPlayers = part === 0 || part === 2;
        status.visible = mark === "x" && !isPlayers;

        return { clip: clip, status: status, isPlayers: isPlayers, isHit: false, number: place * 4 + part };
    }

    startGame() {
        this.instructions.remove();
        this.instructions = null;
        this.mistakes = 0;
        this.keyReleased = true;
        this.listen(this.scene.input, "pointerdown", () => this.clickStage());
        this.activateLoop(0);
    }

    activateLoop(index) {
        this.active = index;
        this.flash.visible = false;
        if(index > 0) {
            this.playSound("Unlock", { volume: 10 });
            this.shrinkSight(getSightScale(index));
        }

        if(index === this.loops.length) {
            this.succeed();
            return;
        }

        for(let i = 0; i < this.loops.length; i++) {
            this.loops[i].clip.alpha = i === index ? 1 : 0.65;
            this.loops[i].clip.visible = i <= index;
        }

        for(let ring = 0; ring < 4; ring++) {
            const isBright = ring === index || ring === index + 1;
            this.stage.child(`ring${ring}`).gotoAndStop(isBright ? "bright" : "dark");
        }
    }

    shrinkSight(scale) {
        this.tween(this.sight, { scaleX: scale, scaleY: scale }, 0.3, Quadratic.In, null);
        this.tween(this.flash, { scaleX: scale, scaleY: scale }, 0.3, Quadratic.In, null);
    }

    clickStage() {
        const mouse = this.stage.mouse;
        if(mouse.x > 0 && mouse.x < 480 && mouse.y > 0 && mouse.y < 300) {
            this.hit();
        }
    }

    hit() {
        if(this.ended) {
            return;
        }

        const loop = this.loops[this.active];
        const note = this.findNote(loop, HIT_ZONE);
        this.playBeat("Beep", 12);
        if(note == null || note.isHit) {
            this.makeMistake(loop);
            return;
        }

        if(!note.isPlayers) {
            return;
        }

        note.isHit = true;
        note.status.visible = true;
        note.status.gotoAndPlay("success");
        if(areAllHit(loop.playerNotes)) {
            this.finishLoop(loop);
        }
    }

    makeMistake(loop) {
        for(const note of loop.playerNotes) {
            note.isHit = false;
            note.status.visible = false;
            note.status.gotoAndStop("normal");
        }

        loop.clip.child("loopArt").gotoAndPlay(`alarm${this.mistakes}`);
        this.mistakes++;
        if(this.mistakes === 4) {
            this.fail();
        }
    }

    finishLoop(loop) {
        loop.stopped = true;
        this.moves.push(loop.playerNotes.map((note) => note.number));
        for(const note of loop.notes) {
            note.status.gotoAndStop("complete");
        }

        this.tween(loop.clip, { angle: 0 }, 1, Elastic.Out, null);
        this.activateLoop(this.active + 1);
    }

    playBeat(name, volume) {
        this.playSound(name, { volume: volume });
        this.flash.visible = true;
        if(this.flashTimer != null) {
            this.flashTimer.stopped = true;
        }

        this.flashTimer = this.after(100, () => this.flash.setVisible(false));
    }

    findNote(loop, zone) {
        const clip = loop.clip;
        const radians = clip.angle * Math.PI / 180;
        const cos = Math.cos(radians);
        const sin = Math.sin(radians);
        let closest = null;
        let closestDistance = Infinity;
        for(const note of loop.notes) {
            const noteX = note.clip.x * clip.scaleX;
            const noteY = note.clip.y * clip.scaleY;
            const x = clip.x + noteX * cos - noteY * sin;
            const y = clip.y + noteX * sin + noteY * cos;
            const distance = Phaser.Math.Distance.Between(x, y, zone.centerX, zone.centerY);
            if(zone.contains(x, y) && distance < closestDistance) {
                closest = note;
                closestDistance = distance;
            }
        }

        return closest;
    }

    update() {
        this.playIntro();
        for(const loop of this.loops) {
            if(!loop.stopped) {
                loop.clip.angle += loop.speed;
            }
        }

        if(this.active == null) {
            return;
        }

        const loop = this.loops[this.active];
        const note = this.findNote(loop, BEAT_ZONE);
        if(note != null && note !== loop.lastNote) {
            loop.lastNote = note;
            this.playOwnNote(note);
        }

        this.checkSpace();
    }

    playIntro() {
        if(this.instructions == null) {
            return;
        }

        const sound = drillLayouts.rhythmLock.introSounds[this.instructions.child("introAnimation").frame];
        if(sound != null) {
            this.playSound(sound, { volume: sound === "Beep" ? 12 : 16 });
        }
    }

    playOwnNote(note) {
        if(!note.isPlayers) {
            this.playBeat("Click", 16);
        }
    }

    checkSpace() {
        const isDown = this.isKeyDown("SPACE");
        if(isDown && this.keyReleased) {
            this.hit();
        }

        this.keyReleased = !isDown;
    }
}

function getSightScale(loopIndex) {
    if(loopIndex === 1) {
        return 0.69;
    }

    return loopIndex === 2 ? 0.47 : 0;
}

function areAllHit(notes) {
    for(const note of notes) {
        if(!note.isHit) {
            return false;
        }
    }

    return true;
}
