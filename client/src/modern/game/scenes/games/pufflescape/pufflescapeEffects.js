import { localize, ASSET_KEY, newPart, placePart } from "./pufflescapeHelper.js";
import { Timer } from "./pufflescapeHud.js";

const COUNTDOWN = 3;

const TRACKS = ["GameplayLoop", "FastGameplayLoop", "GameplayIntro"];
const EFFECT_VOLUMES = { DoorOpen: 0.7, PuffleFall: 0.5 };
const LOUD_EFFECTS = ["DoorUnlock"];

export function createPoof(game, x, y) {
    const poof = newPart(game, "art.Poof");
    placePart(poof, x, y);
    poof.alpha = 0.3;
    poof.addFrameScript(19, () => {
        poof.stop();
        poof.detach();
    });

    game.currentLevel.clip.attachClip(poof);
}

export function createBling(game, x, y) {
    const bling = newPart(game, "art.Bling");
    const animation = bling.getPart("blingAnim");
    placePart(bling, x, y, 2.5);
    animation.addFrameScript(animation.totalFrames, () => {
        animation.stop();
        bling.detach();
    });

    game.currentLevel.clip.attachClip(bling);
}

export function createRaceStart(game, onStart) {
    const clip = newPart(game, "art.RaceStartSplash");
    const label = clip.getPart("textField");
    let countdown = COUNTDOWN;
    clip.x = 380;
    clip.y = 240;
    label.text = countdown;
    game.currentLevel.clip.attachClip(clip);

    const timer = new Timer(game, 1000, COUNTDOWN + 1, () => {
        countdown--;
        label.text = countdown;
        if(countdown === 0) {
            onStart();
            label.text = localize("levelstart_message_text");
        }
    }, () => clip.detach());
    timer.start();
}

export function playSound(game, name, volume = 1) {
    const sound = game.scene.sound.add(ASSET_KEY + name);
    sound.once("complete", () => sound.destroy());
    sound.play({ volume: volume });
}

export function playEffect(game, name) {
    playSound(game, name, EFFECT_VOLUMES[name]);
    if(LOUD_EFFECTS.includes(name)) {
        playSound(game, name);
    }
}

export function createMusic(game) {
    const tracks = {};
    for(const name of TRACKS) {
        tracks[name] = game.scene.sound.add(ASSET_KEY + name);
    }

    tracks.GameplayIntro.on("complete", () => {
        if(game.music.playing === "GameplayIntro") {
            playMusic(game, "GameplayLoop", true);
        }
    });

    return { tracks: tracks, playing: null };
}

export function playMusic(game, name, loop) {
    stopMusic(game);
    game.music.playing = name;
    game.music.tracks[name].play({ loop: loop, volume: 1 });
}

export function playIntroMusic(game) {
    const { playing } = game.music;
    if(playing !== "GameplayIntro" && playing !== "GameplayLoop") {
        playMusic(game, "GameplayIntro", false);
    }
}

export function setMusicVolume(game, volume) {
    const { tracks, playing } = game.music;
    tracks[playing]?.setVolume(volume);
}

function stopMusic(game) {
    const { tracks, playing } = game.music;
    tracks[playing]?.stop();
    game.music.playing = null;
}

export function stopAllSounds(game) {
    stopMusic(game);
    const sounds = game.scene.sound.getAll().filter((sound) => sound.key.startsWith(ASSET_KEY));
    for(const sound of sounds) {
        sound.destroy();
    }
}
