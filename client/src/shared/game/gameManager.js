import Phaser from "phaser";

const BACKGROUND_SOUND_TICK = 250;

export class GameManager {
    constructor(game) {
        this.game = game;
        this.soundTimer = null;

        // phaser queues the next music loop from its update, which stops in a hidden tab
        game.events.on(Phaser.Core.Events.HIDDEN, this.startSoundTimer, this);
        game.events.on(Phaser.Core.Events.VISIBLE, this.stopSoundTimer, this);

        // phaser's ios fix suspends and resumes the context on every tab in, which stutters the music
        if(game.sound.onGameVisible != null) {
            game.events.off(Phaser.Core.Events.VISIBLE, game.sound.onGameVisible, game.sound);
            game.events.on(Phaser.Core.Events.VISIBLE, this.resumeAudio, this);
        }
    }

    resumeAudio() {
        const context = this.game.sound.context;
        if(context == null || context.state === "running") {
            return;
        }

        context.resume();
    }

    startSoundTimer() {
        this.stopSoundTimer();

        let last = performance.now();
        this.soundTimer = setInterval(() => {
            const now = performance.now();
            this.game.sound.update(now, now - last);
            last = now;
        }, BACKGROUND_SOUND_TICK);
    }

    stopSoundTimer() {
        if(this.soundTimer == null) {
            return;
        }

        clearInterval(this.soundTimer);
        this.soundTimer = null;
    }

    getGame() {
        return this.game;
    }
}