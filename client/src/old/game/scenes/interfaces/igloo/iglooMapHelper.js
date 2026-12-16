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
    scene.iglooSpots.forEach((spot, index) => {
        showIglooSpot(spot, index < scene.iglooList.length);
    });

    showIglooPanel(scene.iglooMenu, true);
    showIglooPage(scene, 0);
}

export function showIglooPage(scene, page) {
    const start = page * ROWS_PER_PAGE;
    const maxPage = Math.ceil(scene.iglooList.length / ROWS_PER_PAGE) - 1;
    scene.iglooPage = page;

    scene.iglooNames.forEach((name, index) => {
        showIglooRow(scene, index, scene.iglooList[start + index]);
    });

    setScrollButton(scene.iglooScrollUp, page > 0);
    setScrollButton(scene.iglooScrollDown, page < maxPage);
}

export function joinIglooRow(scene, index) {
    joinListedIgloo(scene, scene.iglooList[scene.iglooPage * ROWS_PER_PAGE + index]);
}

export function joinIglooSpot(scene, index) {
    joinListedIgloo(scene, scene.iglooList[index]);
}

export function joinMyIgloo(scene) {
    joinListedIgloo(scene, ClientPenguin.getClient().getUsername());
}

function joinListedIgloo(scene, username) {
    closeMenu(scene, SCENE_INTERFACE_IGLOO_MAP);
    onJoinIglooTrigger(username);
}

function showIglooRow(scene, index, username) {
    const shown = username != null;
    scene.iglooNames[index].setText(shown ? getDisplayName(username) : "");
    scene.iglooIcons[index].visible = shown;
    scene.iglooButtons[index].input.enabled = shown;
    if(!shown) {
        return;
    }

    setIglooFrame(scene.iglooIcons[index], getIglooIcon(username));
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
