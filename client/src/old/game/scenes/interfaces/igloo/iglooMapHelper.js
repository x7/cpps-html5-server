import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { onJoinIglooTrigger } from '../../world/triggers/joinRoomTrigger.js';
import { closeMenu } from '../interfaceHelper.js';
import { setIglooFrame, showIglooPanel } from '../../../../../shared/game/igloo/iglooEditorHelper.js';
import { sendGetIglooListPacket } from '../../../../network/packets/world/iglooPacket.js';
import { SCENE_INTERFACE_IGLOO_MAP } from '../../sceneNames.js';
import { getDisplayName } from '../../../../../shared/game/penguin/displayNames.js';

const ROWS_PER_PAGE = 8;
const ICON_BUDDY = 1;
const ICON_NONE = 2;
const ICON_ME = 3;

export function setupIglooMap(scene) {
    scene.iglooList = [];
    scene.iglooPage = 0;
    scene.iglooMyName.setText(getDisplayName(ClientPenguin.getClient().getUsername()));
    for(const spot of scene.iglooSpots) {
        showIglooSpot(spot, false);
    }

    showIglooPanel(scene.iglooMenu, false);
    sendGetIglooListPacket();
}

export function showIglooList(scene, igloos) {
    scene.iglooList = [...igloos].sort();
    scene.iglooSpots.forEach((spot, idx) => {
        showIglooSpot(spot, idx < scene.iglooList.length);
    });

    showIglooPanel(scene.iglooMenu, true);
    showIglooPage(scene, 0);
}

export function showIglooPage(scene, page) {
    const start = page * ROWS_PER_PAGE;
    const maxPage = Math.ceil(scene.iglooList.length / ROWS_PER_PAGE) - 1;
    scene.iglooPage = page;

    scene.iglooNames.forEach((name, idx) => {
        showIglooRow(scene, idx, scene.iglooList[start + idx]);
    });

    setScrollButton(scene.iglooScrollUp, page > 0);
    setScrollButton(scene.iglooScrollDown, page < maxPage);
}

export function joinIglooRow(scene, idx) {
    joinListedIgloo(scene, scene.iglooList[scene.iglooPage * ROWS_PER_PAGE + idx]);
}

export function joinIglooSpot(scene, idx) {
    joinListedIgloo(scene, scene.iglooList[idx]);
}

export function joinMyIgloo(scene) {
    joinListedIgloo(scene, ClientPenguin.getClient().getUsername());
}

function joinListedIgloo(scene, username) {
    closeMenu(scene, SCENE_INTERFACE_IGLOO_MAP);
    onJoinIglooTrigger(username);
}

function showIglooRow(scene, idx, username) {
    const shown = username != null;
    scene.iglooNames[idx].setText(shown ? getDisplayName(username) : "");
    scene.iglooIcons[idx].visible = shown;
    scene.iglooButtons[idx].input.enabled = shown;
    if(!shown) {
        return;
    }

    setIglooFrame(scene.iglooIcons[idx], getIglooIcon(username));
}

function getIglooIcon(username) {
    const client = ClientPenguin.getClient();
    if(username === client.getUsername()) {
        return ICON_ME;
    }

    return client.isBuddy(username) ? ICON_BUDDY : ICON_NONE;
}

function showIglooSpot(spot, shown) {
    spot.visible = shown;
    spot.input.enabled = shown;
}

function setScrollButton(button, enabled) {
    button.alpha = enabled ? 1 : 0.5;
    button.input.enabled = enabled;
}
