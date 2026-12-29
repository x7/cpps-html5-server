const MP3_PADDING = 0.05;
const START_DELAY = 0.1;

function createSource(scene, key, output) {
    const source = scene.sound.context.createBufferSource();
    source.buffer = scene.cache.audio.get(key);
    source.connect(output);

    return source;
}

function stopSource(source) {
    source.onended = null;
    source.stop();
    source.disconnect();
}

// keeps every loop running so they stay on the beat, only the volume changes

export class LoopBank {
    constructor(scene, loops) {
        this.scene = scene;
        this.loops = loops;
        this.playing = new Map();
    }

    start(time = this.scene.sound.context.currentTime) {
        this.stop();
        for(const [name, { key, seconds }] of Object.entries(this.loops)) {
            this.playing.set(name, this.startLoop(key, seconds, time));
        }
    }

    startLoop(key, seconds, time) {
        const { context, destination } = this.scene.sound;
        const volume = context.createGain();
        volume.gain.value = 0;
        volume.connect(destination);

        const source = createSource(this.scene, key, volume);
        const { duration } = source.buffer;
        const start = duration - seconds > MP3_PADDING ? MP3_PADDING : 0;
        source.loop = true;
        source.loopStart = start;
        source.loopEnd = Math.min(duration, start + seconds);
        source.start(time, start);

        return { source: source, volume: volume, isOn: false };
    }

    isOn(name) {
        return this.playing.get(name)?.isOn === true;
    }

    setOn(name, isOn, time = this.scene.sound.context.currentTime) {
        const loop = this.playing.get(name);
        if(loop == null) {
            return;
        }

        loop.isOn = isOn;
        loop.volume.gain.setValueAtTime(isOn ? 1 : 0, time);
    }

    mute(time) {
        for(const name of this.playing.keys()) {
            this.setOn(name, false, time);
        }
    }

    stop() {
        for(const { source, volume } of this.playing.values()) {
            stopSource(source);
            volume.disconnect();
        }

        this.playing.clear();
    }
}

// a song is a list of { time, loop, sound, isOn, mute, cutsLast } with the times in milliseconds

export class SongPlayer {
    constructor(scene, loops) {
        this.scene = scene;
        this.bank = new LoopBank(scene, loops);
        this.sounds = [];
        this.timer = null;
    }

    get isPlaying() {
        return this.timer != null;
    }

    play({ events, duration }, onEnd) {
        this.stop();
        const { context, destination } = this.scene.sound;
        const start = context.currentTime + START_DELAY;
        this.bank.start(start);
        for(const event of events) {
            this.addEvent(event, start + event.time / 1000);
        }

        // silent source, so the end follows the audio clock
        this.timer = context.createConstantSource();
        this.timer.offset.value = 0;
        this.timer.connect(destination);
        this.timer.onended = () => {
            this.stop();
            onEnd?.();
        };
        this.timer.start(start);
        this.timer.stop(start + duration / 1000);
    }

    addEvent({ loop, sound, isOn, mute, cutsLast }, time) {
        if(mute) {
            this.bank.mute(time);
            return;
        }

        if(loop != null) {
            this.bank.setOn(loop, isOn ?? !this.bank.isOn(loop), time);
            return;
        }

        if(cutsLast) {
            this.sounds[this.sounds.length - 1]?.stop(time);
        }

        const source = createSource(this.scene, sound, this.scene.sound.destination);
        source.start(time);
        this.sounds.push(source);
    }

    stop() {
        this.bank.stop();
        this.sounds.forEach(stopSource);
        this.sounds = [];
        if(this.timer != null) {
            stopSource(this.timer);
            this.timer = null;
        }
    }
}
