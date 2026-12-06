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
    if(!client.musicMuted) {
        client.soundMuted = false;
    }

    applyMuteSettings(scene);
}

export function toggleMuteSound(scene) {
    const client = ClientPenguin.getClient();
    client.soundMuted = !client.soundMuted;
    client.musicMuted = client.soundMuted;

    applyMuteSettings(scene);
}

function applyMuteSettings(scene) {
    scene.game.sound.mute = ClientPenguin.getClient().soundMuted;
    scene.audioManager.updateMutes();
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
