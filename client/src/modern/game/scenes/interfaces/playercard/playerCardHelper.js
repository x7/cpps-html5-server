import { getSceneManager } from "../../../../main";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { roomManager } from "../../../rooms/roomManager";
import { showScene } from "../../sceneHelper";
import { SCENE_INTERFACE_PLAYER_CARD, SCENE_INTERFACE_POSTCARDS, SCENE_INTERFACE_STAMP_BOOK } from "../../sceneNames";
import { getKnownPenguin } from "../friends/friendsHelper";

let cardPosition = { x: 0, y: 0 };

export function placePlayerCard(container) {
    container.setPosition(cardPosition.x, cardPosition.y);
}

export function movePlayerCard(container, x, y) {
    container.setPosition(x, y);
    cardPosition = { x: x, y: y };
}

export function showPlayerCard(username, isMine) {
    const sceneManager = getSceneManager();
    const data = { username: username, isMine: isMine, launchScene: true };
    if(getOpenPlayerCard(username) != null) {
        return;
    }

    if(sceneManager.isActive(SCENE_INTERFACE_PLAYER_CARD)) {
        sceneManager.restart(SCENE_INTERFACE_PLAYER_CARD, data);
        return;
    }

    sceneManager.launch(SCENE_INTERFACE_PLAYER_CARD, data);
}

export function getOpenPlayerCard(username) {
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_INTERFACE_PLAYER_CARD)) {
        return null;
    }

    const playerCard = sceneManager.get(SCENE_INTERFACE_PLAYER_CARD);
    if(playerCard.username !== username) {
        return null;
    }

    return playerCard;
}

export function toggleMyPlayerCard(username) {
    const sceneManager = getSceneManager();
    const playerCard = sceneManager.get(SCENE_INTERFACE_PLAYER_CARD);

    if(sceneManager.isActive(SCENE_INTERFACE_PLAYER_CARD) && playerCard.isMine) {
        sceneManager.stop(SCENE_INTERFACE_PLAYER_CARD);
        return;
    }

    showPlayerCard(username, true);
}

export function openStampBook(scene) {
    const sceneManager = getSceneManager();
    const editable = scene.isMine && ClientPenguin.getClient().isMember();

    sceneManager.launch(SCENE_INTERFACE_STAMP_BOOK, { username: scene.username, editable: editable });
}

export function openPostcards(scene) {
    getSceneManager().stop(SCENE_INTERFACE_PLAYER_CARD);
    showScene(SCENE_INTERFACE_POSTCARDS, { recipient: scene.username });
}

export function getCardPenguin(username, isMine) {
    if(isMine) {
        return ClientPenguin.getClient();
    }

    const player = roomManager.getRoom()?.getPlayerByUsername(username);
    if(player != null) {
        return player;
    }

    return getKnownPenguin(username);
}
