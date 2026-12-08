import { ClientPenguin } from '../../../penguin/clientPenguin.js';

export function getAgeText(age) {
    if(age == 1) {
        return `Your penguin is ${age} day old`;
    }

    return `Your penguin is ${age} days old`;
}

export function getCheckboxFrame(checked) {
    if(checked) {
        return "settings/checkboxChecked";
    }

    return "settings/checkbox";
}

export function toggleMuteMusic(checkbox) {
    const client = ClientPenguin.getClient();
    client.musicMuted = !client.musicMuted;
    checkbox.setFrame(getCheckboxFrame(client.musicMuted));

    const room = client.getPenguinContainer().scene;
    room.updateMusic();
}
