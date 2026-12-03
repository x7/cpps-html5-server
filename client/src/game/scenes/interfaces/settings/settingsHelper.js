import { ClientPenguin } from "../../../penguin/clientPenguin";

export function getPenguinAgeText(age) {
    if(age == 1) {
        return `Your penguin is ${age} day old`;
    }

    return `Your penguin is ${age} days old`;
}

export function toggleMuteMusic(scene) {
    const client = ClientPenguin.getClient();
    client.musicMuted = !client.musicMuted;

    // TODO: stop room music once music and sounds are split
    if(!client.musicMuted) {
        client.soundMuted = false;
        scene.game.sound.mute = false;
    }

    updateSettingsCheckboxes(scene);
}

export function toggleMuteSound(scene) {
    const client = ClientPenguin.getClient();
    client.soundMuted = !client.soundMuted;
    client.musicMuted = client.soundMuted;
    scene.game.sound.mute = client.soundMuted;

    updateSettingsCheckboxes(scene);
}

export function updateSettingsCheckboxes(scene) {
    const client = ClientPenguin.getClient();
    const [musicCheck, soundCheck] = scene.muteChecks;

    musicCheck.setFrame(getCheckboxFrame(client.musicMuted));
    soundCheck.setFrame(getCheckboxFrame(client.soundMuted));
}

function getCheckboxFrame(checked) {
    if(checked) {
        return "settings/checkboxChecked";
    }

    return "settings/checkbox";
}

export function addSettingsButtonStates(button, frame) {
    button.on("pointerover", () => {
        button.setFrame(`${frame}Over`);
    });

    button.on("pointerout", () => {
        button.setFrame(frame);
    });

    button.on("pointerdown", () => {
        button.setFrame(`${frame}Down`);
    });

    button.on("pointerup", () => {
        button.setFrame(`${frame}Over`);
    });
}
