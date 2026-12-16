import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getOpenScene } from '../../sceneHelper.js';
import { SCENE_INTERFACE_PLAYER_CARD } from '../../sceneNames.js';

export function getOpenPlayerCard() {
    return getOpenScene(SCENE_INTERFACE_PLAYER_CARD);
}

export function isLocalCard(scene) {
    return scene.cardPlayer == null;
}

export function getCardPlayer(scene) {
    if(!isLocalCard(scene)) {
        return scene.cardPlayer;
    }

    return describePlayer(ClientPenguin.getClient());
}

export function describePlayer(penguin) {
    return {
        username: penguin.getUsername(),
        color: penguin.getColor(),
        member: penguin.isMember(),
        membershipBadge: penguin.getMembershipBadge(),
        items: penguin.getItems()
    };
}
