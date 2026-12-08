import { getSavedPenguins, forgetSavedPenguin } from "./savedPenguins.js";
import { addSavedCards, addLoginCard } from "./savedPenguinCards.js";

export function showFirstView(scene, client) {
    if(getSavedPenguins(client.game).length > 0) {
        showSelection(scene, client);
        return;
    }

    showNewPlayer(scene, client);
}

export function showNewPlayer(scene, client) {
    setView(scene, client, "newPlayer");
    scene.savedToken = null;
    client.setFields(scene, "", "", false, false);
}

export function dropSavedToken(scene, client) {
    if(!scene.savedToken) {
        return;
    }

    scene.savedToken = null;
    client.clearPassword(scene);
}

export function forgetPenguin(scene, client) {
    const left = forgetSavedPenguin(client.game, scene.savedPlayer.username);
    if(left == 0) {
        client.goToStart(scene);
        return;
    }

    showSelection(scene, client);
}

function showSelection(scene, client) {
    setView(scene, client, "selection");
    scene.selectionCards.removeAll(true);

    const players = getSavedPenguins(client.game);
    addSavedCards(scene, scene.selectionCards, players, getCardStyle(client, (player) => showPlayerLogin(scene, client, player)));
}

function showPlayerLogin(scene, client, player) {
    setView(scene, client, "player");
    scene.savedPlayer = player;
    scene.playerCard.removeAll(true);
    addLoginCard(scene, scene.playerCard, player, getCardStyle(client, () => showSelection(scene, client)));

    scene.savedToken = player.mask ? player.token : null;
    client.setFields(scene, player.username, scene.savedToken ? player.mask : "", true, scene.savedToken != null);
}

function getCardStyle(client, onSelect) {
    return { font: client.font, tint: client.tint, loadTexture: client.loadTexture, onSelect };
}

function setView(scene, client, view) {
    for(const [name, container] of Object.entries(scene.loginViews)) {
        container.visible = name == view;
    }

    client.placeFields(scene, view);
}
