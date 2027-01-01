import { getSceneManager } from '../../../../main.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { SCENE_FIELD_OP_COMPLETE, SCENE_GAME_FIELD_OP, SCENE_INTERFACE, SCENE_INTERFACE_EPF_PHONE, SCENE_ROOM_EPF_COMMAND_ROOM } from '../../sceneNames.js';
import { closePhone, hideAllViews, refreshEpfPhoneIcon, turnPhone } from './epfphoneHelper.js';

export const FIELD_OP_PENDING = 0;
export const FIELD_OP_IN_PROGRESS = 1;
export const FIELD_OP_DONE = 2;
export const phoneScreen = { x: 320, y: 180, width: 960, height: 600 };

const SPOT_SIZE = 70;
const gamePos = { x: 1280, y: 180, scale: 1 / 0.6, angle: 90 };

export function checkFieldOpSpot(player) {
    const client = ClientPenguin.getClient();
    const { room, x, y } = client.getFieldOp() ?? {};
    const onSpot = client.getCurrentRoom() === room
        && Math.abs(player.getX() - x) <= SPOT_SIZE
        && Math.abs(player.getY() - y) <= SPOT_SIZE;
    setOnFieldOpSpot(onSpot);
}

export function setOnFieldOpSpot(onSpot) {
    const client = ClientPenguin.getClient();
    if(client.isOnFieldOpSpot() === onSpot) {
        return;
    }

    client.setOnFieldOpSpot(onSpot);
    refreshEpfPhoneIcon();
}

export function canPlayFieldOp() {
    const client = ClientPenguin.getClient();

    return client.isOnFieldOpSpot() && client.getFieldOp().status === FIELD_OP_IN_PROGRESS;
}

export function isFieldOpPending() {
    return ClientPenguin.getClient().getFieldOp()?.status === FIELD_OP_PENDING;
}

export function showFieldOpStatus(scene) {
    const { status, orders } = ClientPenguin.getClient().getFieldOp();
    const { base, orders: ordersText, goThere } = scene.fieldOps;
    const screens = {
        [FIELD_OP_PENDING]: ["epfphonefieldops", "phone/fieldops/pending"],
        [FIELD_OP_IN_PROGRESS]: ["epfphonefieldops", "phone/fieldops/inProgress"],
        [FIELD_OP_DONE]: ["epfphone", "phone/fieldops/base"]
    };
    base.setTexture(...screens[status]);
    ordersText.setText(orders);
    ordersText.visible = status === FIELD_OP_IN_PROGRESS;
    goThere.visible = status === FIELD_OP_PENDING && ClientPenguin.getClient().getCurrentRoom() !== SCENE_ROOM_EPF_COMMAND_ROOM;
}

export function startFieldOp(scene) {
    hideAllViews(scene);
    setClicksBlocked(scene, true);
    document.activeElement?.blur();
    turnPhone(scene, "fieldOp", gamePos, () => {
        scene.sceneManager.launch(SCENE_GAME_FIELD_OP);
    });
}

export function closeFieldOp(scene) {
    setClicksBlocked(scene, false);
    closeScreen(scene.sceneManager, SCENE_GAME_FIELD_OP);
    closeScreen(scene.sceneManager, SCENE_FIELD_OP_COMPLETE);
}

function closeScreen(sceneManager, key) {
    const screen = sceneManager.get(key);
    if(sceneManager.isActive(key)) {
        screen.closeGame();
        return;
    }

    // still loading
    if(sceneManager.getLaunchedScenes().has(screen)) {
        sceneManager.stop(key);
    }
}

function setClicksBlocked(scene, blocked) {
    scene.fieldOps.blocker.input.enabled = blocked;
    scene.sceneManager.get(SCENE_INTERFACE).chatText.node.disabled = blocked;
}

export function onFieldOpChanged(puzzle, attempt) {
    refreshEpfPhoneIcon();
    const sceneManager = getSceneManager();
    sceneManager.getCurrentScene().events.emit("field-op-changed");
    if(!sceneManager.isActive(SCENE_GAME_FIELD_OP)) {
        return;
    }

    const game = sceneManager.get(SCENE_GAME_FIELD_OP);
    const { status } = ClientPenguin.getClient().getFieldOp();
    if(status === FIELD_OP_IN_PROGRESS && game.starting) {
        game.receivePuzzle(puzzle, attempt);
        return;
    }

    const phone = sceneManager.get(SCENE_INTERFACE_EPF_PHONE);
    if(status !== FIELD_OP_DONE) {
        closePhone(phone);
        return;
    }

    game.closeGame();
    sceneManager.launch(SCENE_FIELD_OP_COMPLETE);
}

export function placeOnPhone(scene, movieHolder) {
    const { x, y, width, height } = phoneScreen;
    const screen = scene.make.graphics({}, false);
    screen.fillStyle(0xffffff);
    screen.fillRect(x, y, width, height);
    movieHolder.setPosition(x, y);
    movieHolder.enableFilters();
    movieHolder.filters.external.addMask(screen);
}
