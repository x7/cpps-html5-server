import Phaser from "phaser";
import drillData from "../../../gamedata/games/spydrills/drills.json";
import { Drill, shuffle } from "./drill.js";

const { Elastic, Quadratic } = Phaser.Math.Easing;

const TUMBLERS_NEEDED = 10;
const TUMBLER_SPACE = 185;

export class Tumblers extends Drill {
    showInstructions() {
        this.screen = this.stage.child("gameScreen");
        this.screen.visible = false;
        this.row = this.screen.child("playScreen");
        this.tumblers = drillData.tumblers.map((settings, index) => this.createTumbler(settings, index));
        this.stage.child("menuScreen.engageButton").onRelease = () => this.startGame();
    }

    skipInstructions() {
        this.startGame();
    }

    createTumbler({ speed, backwards = false, changesSpeed = false, turnsAround = false, quarters = false }, index) {
        const direction = backwards ? -1 : 1;
        const step = quarters ? 90 : 30;

        return {
            clip: this.attach("Tumbler", index * TUMBLER_SPACE, 0, this.row),
            speed: speed * direction,
            direction: direction,
            changesSpeed: changesSpeed,
            turnsAround: turnsAround,
            target: Math.floor(Math.round(Math.random() * 360) / step) * step,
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
        for(const name of ["indicatorCorrect_tumbler", "yesWires", "yesTickMarks", "angleHolder.yesAngleHolder"]) {
            this.screen.child(name).visible = shown === "correct";
        }

        for(const name of ["indicatorWrong_tumbler", "noWires", "noTickMarks", "angleHolder.noAngleHolder"]) {
            this.screen.child(name).visible = shown === "wrong";
        }
    }

    stopTumbler() {
        if(!this.turning) {
            return;
        }

        this.turning = false;
        const tumbler = this.tumblers[this.current];
        tumbler.clip.onPress = null;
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
        for(const name of ["lifeLow", "lifeMid", "lifeFull"]) {
            this.screen.child(`life.${name}`).nextFrame();
        }
    }

    turnToTarget({ clip, angle, target }, seconds) {
        const end = getClosestTarget(angle, target);
        this.tween(clip.child("errorMargin.errorMarginCone"), { alpha: 0 }, seconds, Quadratic.Out);
        this.tween(clip, { angle: [angle, end] }, seconds, Quadratic.Out, () => {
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
        this.tween(previous, { scaleX: 1, scaleY: 1 }, 1, Quadratic.Out);
        this.tween(next.clip, { scaleX: 2, scaleY: 2 }, 1, Quadratic.Out);
        this.showLights("none");
        this.playSound("angle_flip", { volume: 2, loops: 3 });

        this.shownAngles = shuffle(Array.from({ length: 16 }, (angle, index) => index * 30 % 360));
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

        const size = [4, 7, 10].filter((first) => this.current >= first).length;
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
        const { clip, speed } = tumbler;
        clip.angle += speed;
        if(clip.angle < 0 && tumbler.changesSpeed) {
            clip.angle += speed / 2;
        }

        tumbler.angle = Math.round(clip.angle < 0 ? clip.angle + 360 : clip.angle);
        if(tumbler.turnsAround && (tumbler.angle > 350 || tumbler.angle < 10)) {
            tumbler.direction *= -1;
            tumbler.speed *= tumbler.direction;
        }
    }
}

function getClosestTarget(angle, target) {
    if(target === 0 && angle >= 330) {
        return 360;
    }

    return target === 360 && angle <= 30 ? 0 : target;
}

const HIT_ZONE = new Phaser.Geom.Rectangle(226.5, 20, 25, 87);
const BEAT_ZONE = new Phaser.Geom.Rectangle(237, 20, 6.25, 87);

export class RhythmLock extends Drill {
    showInstructions() {
        this.instructions = this.attach("lib_screen_instruction");
        this.attachEngageButton(this.instructions, () => this.startGame());

        this.stage.child("hitZone").visible = false;
        this.sight = this.stage.child("hitSight");
        this.flash = this.stage.child("borderFlash");
        this.flash.visible = false;
        this.loops = [0, 1, 2].map((index) => this.createLoop(this.stage.child(`rhythmLoop${index}`)));
    }

    skipInstructions() {
        this.startGame();
    }

    createLoop(clip) {
        const measure = Phaser.Utils.Array.GetRandom(drillData.rhythmLock.measures);
        const beatsPerMinute = 120 / clip.scaleX;
        const notes = [...measure].flatMap((mark, index) => this.createNotes(clip, mark, index + 1));

        return {
            clip: clip,
            notes: notes,
            playerNotes: notes.filter((note) => note.isPlayers),
            // degrees each tick, one turn is eight beats of four parts
            speed: beatsPerMinute / 60 / 32 * 360 * this.tickTime / 1000,
            lastNote: null,
            stopped: false
        };
    }

    createNotes(loop, mark, place) {
        return Array.from({ length: 4 }, (note, part) => {
            const angle = -place * 360 / 32 - part * 90;
            const radians = angle * Math.PI / 180;
            const clip = this.attach("Note", 87.5 * Math.cos(radians), 87.5 * Math.sin(radians), loop);
            clip.angle = angle + 90;
            clip.visible = place < 8;

            const status = clip.child("noteStatus");
            const isPlayers = part === 0 || part === 2;
            status.visible = mark === "x" && !isPlayers;

            return { clip: clip, status: status, isPlayers: isPlayers, isHit: false };
        }).filter(() => mark === "x");
    }

    startGame() {
        this.instructions.remove();
        this.instructions = null;
        this.mistakes = 0;
        this.keyReleased = true;
        this.stageClick = () => this.clickStage();
        this.scene.input.on("pointerdown", this.stageClick);
        this.activateLoop(0);
    }

    end(won) {
        this.scene.input.off("pointerdown", this.stageClick);
        super.end(won);
    }

    activateLoop(index) {
        this.active = index;
        this.flash.visible = false;
        if(index > 0) {
            this.playSound("Unlock", { volume: 10 });
            this.shrinkSight([0.69, 0.47, 0][index - 1]);
        }

        if(index === this.loops.length) {
            this.succeed();
            return;
        }

        this.loops.forEach(({ clip }, number) => {
            clip.alpha = number === index ? 1 : 0.65;
            clip.visible = number <= index;
        });
        for(const ring of [0, 1, 2, 3]) {
            const isBright = ring === index || ring === index + 1;
            this.stage.child(`ring${ring}`).gotoAndStop(isBright ? "bright" : "dark");
        }
    }

    shrinkSight(scale) {
        for(const clip of [this.sight, this.flash]) {
            this.tween(clip, { scaleX: scale, scaleY: scale }, 0.3, Quadratic.In);
        }
    }

    clickStage() {
        const { x, y } = this.stage.mouse;
        if(x > 0 && x < 480 && y > 0 && y < 300) {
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
        if(loop.playerNotes.every(({ isHit }) => isHit)) {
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
        for(const { status } of loop.notes) {
            status.gotoAndStop("complete");
        }

        this.tween(loop.clip, { angle: 0 }, 1, Elastic.Out);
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

    findNote({ clip, notes }, zone) {
        const angle = clip.angle * Math.PI / 180;
        const getPoint = (note) => {
            const x = note.clip.x * clip.scaleX;
            const y = note.clip.y * clip.scaleY;

            return new Phaser.Math.Vector2(clip.x + x * Math.cos(angle) - y * Math.sin(angle), clip.y + x * Math.sin(angle) + y * Math.cos(angle));
        };
        const getDistance = (note) => Phaser.Math.Distance.BetweenPoints(getPoint(note), Phaser.Geom.Rectangle.GetCenter(zone));
        const found = notes.filter((note) => Phaser.Geom.Rectangle.ContainsPoint(zone, getPoint(note)));

        return found.sort((first, second) => getDistance(first) - getDistance(second))[0] ?? null;
    }

    update() {
        this.playIntro();
        for(const loop of this.loops.filter(({ stopped }) => !stopped)) {
            loop.clip.angle += loop.speed;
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
        const sound = drillData.rhythmLock.introSounds[this.instructions?.child("introAnimation").frame];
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
