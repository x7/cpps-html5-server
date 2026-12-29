import { ClientPenguin } from "../penguin/clientPenguin";

const HIDDEN_UPDATE_TIME = 1000;

export class AudioManager {
    constructor(game, sceneManager, assetManager) {
        this.game = game;
        this.sceneManager = sceneManager;
        this.assetManager = assetManager;
        this.musicPlaying = new Map();
        this.pausedMusic = new Map();
        this.keepLoopingWhileHidden();
    }

    keepLoopingWhileHidden() {
        setInterval(() => {
            if(document.hidden) {
                this.game.sound.update(0, 0);
            }
        }, HIDDEN_UPDATE_TIME);
    }

    play(key) {
        if(!this.assetManager.exist(key)) {
            console.log(`The audio ${key} has not been loaded yet`);
            return;
        }

        const scene = this.sceneManager.getCurrentScene();
        if(scene == null) {
            return;
        }

        if(!this.assetManager.isAudioReady(key)) {
            this.assetManager.runWhenAudioReady(scene, key, () => this.play(key));
            return;
        }

        if(this.isPlaying(key)) {
            this.stop(key);
        }

        const audioSettings = scene.cache.json.get("audio-json")?.[key];
        const audio = scene.sound.add(key, { ...audioSettings });
        this.start(key, audio);
    }

    start(key, audio) {
        audio.setMute(this.shouldMute(key));
        audio.play();
        this.musicPlaying.set(key, audio);
    }

    shouldMute(key) {
        const client = ClientPenguin.getClient();
        if(client == null) {
            return false;
        }

        return client.soundMuted || (client.musicMuted && key.includes("music"));
    }

    updateMutes() {
        for(const [key, audio] of [...this.musicPlaying, ...this.pausedMusic]) {
            audio.setMute(this.shouldMute(key));
        }
    }

    stop(key) {
        if(!this.isPlaying(key)) {
            return;
        }

        this.musicPlaying.get(key).stop();
        this.musicPlaying.delete(key);
    }

    stopAllMusic() {
        for(const audio of [...this.musicPlaying.values(), ...this.pausedMusic.values()]) {
            audio.stop();
        }

        this.musicPlaying.clear();
        this.pausedMusic.clear();
    }

    pause(key) {
        if(!this.isPlaying(key)) {
            return;
        }

        const audio = this.musicPlaying.get(key);
        audio.pause();
        this.musicPlaying.delete(key);
        this.pausedMusic.set(key, audio);
    }

    resume(key) {
        const audio = this.pausedMusic.get(key);
        if(audio == null) {
            return;
        }

        audio.resume();
        this.musicPlaying.set(key, audio);
        this.pausedMusic.delete(key);
    }

    isPlaying(key) {
        return this.musicPlaying.get(key)?.isPlaying === true;
    }

    setLoop(key, loop) {
        this.musicPlaying.get(key)?.setLoop(loop);
    }
}
