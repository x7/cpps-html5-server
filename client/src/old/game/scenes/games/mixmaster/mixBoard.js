import { LoopBank } from "../../../../../shared/game/music/songPlayer.js";
import { BASS_LOOPS, DRUM_LOOPS, MELODY_LOOPS, MixRecording, getLoops, getSoundKey } from "./mixPacks.js";

const MAX_ACTIONS = 300;
const RACK_DELAY = 100;
const RACKS = [null, "rackmountedDrumLoops", "rackmountedBassLines", "rackmountedMelodyLoops"];
const LOUD_LOOPS = [8, 9, 10];
const LOUDEST_LOOP = 11;
const FIRST_LOOP = 6;
const NOTE_COUNT = 13;
const LOOP_NAME = /^beatbox_sequence(\d+)$/;

// the sequencer slots the buttons use, the first six are never played
const SEQUENCE = [null, null, null, null, null, null, ...DRUM_LOOPS, ...MELODY_LOOPS, ...BASS_LOOPS];

export class MixBoard {
    constructor(scene, clip, pack, { onClose, onRecorded }) {
        this.scene = scene;
        this.clip = clip;
        this.pack = pack;
        this.onClose = onClose;
        this.onRecorded = onRecorded;
        this.game = clip.child("gameMC");
        this.bar = clip.child("recordBar");
        this.bank = new LoopBank(scene, getLoops(pack));
        this.buttons = [[], []];
        this.effects = {};
        this.ready = 0;
        this.recording = null;
        this.eventCount = 0;
        this.startTime = scene.time.now;

        this.bank.start();
        this.setupBar();
        this.refreshAnimatedElements();
        this.rackTimer = scene.time.addEvent({ delay: RACK_DELAY, repeat: RACKS.length - 1, callback: () => this.openRack() });
    }

    // what the scripts of the original board call

    get beatbox() {
        return this;
    }

    playSound(sound, id, volume, offset, loops, allowMultiple) {
        this.effects[id] = sound;
        const key = getSoundKey(this.pack, sound);
        if(!allowMultiple && this.scene.sound.getAllPlaying().some((playing) => playing.key === key)) {
            return;
        }

        this.scene.sound.play(key);
    }

    isBeatboxMuted(name, index) {
        return !this.bank.isOn(SEQUENCE[index]);
    }

    muteBeatboxSound(name, index) {
        this.bank.setOn(SEQUENCE[index], false);
    }

    unmuteBeatboxSound(name, index) {
        const isReady = Math.floor(index / 5) < this.ready;
        if(isReady) {
            this.bank.setOn(SEQUENCE[index], true);
        }

        return isReady;
    }

    registerButton(clip, index, type) {
        this.buttons[type].push({ clip, index });
    }

    buttonRollOver(clip) {
        clip.gotoAndStop("over");
    }

    buttonRollOut(clip, index) {
        clip.gotoAndStop(this.isBeatboxMuted(null, index) ? "off" : "on");
    }

    buttonRelease(clip, index, type) {
        const wasMuted = this.isBeatboxMuted(null, index);
        for(const button of this.buttons[type]) {
            this.muteBeatboxSound(null, button.index);
        }

        if(wasMuted) {
            this.unmuteBeatboxSound(null, index);
        }

        this.refreshButtons(type);
    }

    refreshAnimatedElements() {
        const energy = this.getEnergy();
        const mode = energy > 0 ? "on" : "off";
        this.game.child("penguin").gotoAndStop(getDance(energy));
        for(const path of ["rackmountedDrumLoops.equaliser", "mixer.equaliser", "speakers", "leftTurntable", "rightTurntable"]) {
            this.game.child(path)?.gotoAndStop(mode);
        }
    }

    stopSounds() {
        this.recording?.addMute(this.scene.time.now);
        this.bank.mute();
        this.buttons.forEach((buttons, type) => this.refreshButtons(type));
        for(let i = 1; i <= MELODY_LOOPS.length; i++) {
            this.game.child(`rackmountedMelodyLoops.slider${i}`)?.gotoAndStop("off");
        }

        this.refreshAnimatedElements();
    }

    // everything the scripts leave to the game

    recordSound(id) {
        if(this.recording == null || id === "mute") {
            return;
        }

        const [, index] = LOOP_NAME.exec(id) ?? [];
        this.recording.add(index == null ? this.effects[id] : SEQUENCE[index], this.scene.time.now);
        this.eventCount++;
        this.bar.child("progress")?.gotoAndStop(this.eventCount);
        if(this.eventCount === MAX_ACTIONS) {
            this.stopRecording();
        }
    }

    refreshButtons(type) {
        for(const { clip, index } of this.buttons[type]) {
            this.buttonRollOut(clip, index);
        }
    }

    getEnergy() {
        let energy = 0;
        for(let index = FIRST_LOOP; index < SEQUENCE.length; index++) {
            if(this.isBeatboxMuted(null, index)) {
                continue;
            }

            energy += getLoopEnergy(index);
        }

        return energy;
    }

    openRack() {
        const rack = RACKS[this.ready];
        this.ready++;
        if(rack != null) {
            this.game.child(rack).gotoAndStop("on");
        }
    }

    setupBar() {
        const { bar } = this;
        this.setRecordingShown(false);
        bar.child("recording_txt").setText(this.scene.ui.strings.recording_bar_txt);
        this.clip.child("closeBtn").onRelease = () => this.onClose();
        bar.child("record").onRelease = () => this.startRecording();
        bar.child("recordStop").onRelease = () => this.stopRecording();
        bar.child("silence").onRelease = () => this.stopSounds();
    }

    setRecordingShown(isRecording) {
        this.bar.child("record").visible = !isRecording;
        this.bar.child("recordStop").visible = isRecording;
        this.bar.child("recording_txt").visible = isRecording;
    }

    startRecording() {
        this.stopSounds();
        this.setRecordingShown(true);

        // the saved mix starts its loops from the beginning, so the recording has to as well
        this.bank.start();
        this.startTime = this.scene.time.now;
        this.recording = new MixRecording(this.pack, this.startTime);
    }

    stopRecording() {
        if(this.recording == null) {
            return;
        }

        const { recording } = this;
        this.setRecordingShown(false);
        this.recording = null;
        this.stopSounds();
        this.bank.stop();
        for(const name of ["record", "silence"]) {
            this.bar.child(name).vars.enabled = false;
        }

        this.onRecorded(recording.finish(this.scene.time.now));
    }

    update() {
        const { barLength } = this.pack;
        const progress = (this.scene.time.now - this.startTime) % barLength / barLength;
        const frame = Math.round(this.game.child("penguin.animation").totalFrames * progress);
        for(const path of ["penguin", "speakers", "rackmountedDrumLoops.equaliser", "mixer.equaliser"]) {
            this.game.child(`${path}.animation`)?.gotoAndStop(frame);
        }

        for(let i = 1; i <= NOTE_COUNT; i++) {
            this.lightKey(this.game.child(`noteKey${i}`), this.game.child(`note${i}`));
        }
    }

    lightKey(key, area) {
        const { x, y } = area.mouse;
        const isOver = x > 0 && y > 0 && x < area.width && y < area.height;
        if(isOver) {
            key.gotoAndStop("on");
            return;
        }

        if(key.frame <= 2) {
            key.gotoAndStop("off");
        }
    }

    destroy() {
        this.rackTimer.remove();
        this.bank.stop();
    }
}

function getLoopEnergy(index) {
    if(index === LOUDEST_LOOP) {
        return 4;
    }

    return LOUD_LOOPS.includes(index) ? 2 : 1;
}

function getDance(energy) {
    if(energy > 4) {
        return "high";
    }

    if(energy > 2) {
        return "on";
    }

    return energy > 0 ? "low" : "off";
}
