import { ClientPenguin } from "../../../penguin/clientPenguin";
import { askJoinTable, setupRoomTables } from "../../../../../shared/game/tables/roomTables.js";
import { sendGetTablesPacket, sendJoinTablePacket, sendLeaveTablePacket } from "../../../../network/packets/world/tablePacket";
import { isNewTriggerEntry } from "../triggers/triggerHelper";
import { walkToPoint } from "../walkHelper";
import { SCENE_GAME_FIND_FOUR, SCENE_GAME_MANCALA, SCENE_GAME_PROMPT, SCENE_GAME_TREASURE_HUNT } from "../../sceneNames";

const GAME_SCENES = { four: SCENE_GAME_FIND_FOUR, mancala: SCENE_GAME_MANCALA, treasurehunt: SCENE_GAME_TREASURE_HUNT };

const FIND_FOUR_CHAIRS = { sideways: 70, upright: 45, floor: 30 };

const FIRST_PLAYER_FACING = {
    200: "top_right",
    201: "top_right",
    202: "top_left",
    203: "top_left",
    205: "top_right",
    206: "bottom_left",
    207: "bottom_right"
};

function createApi(prefix, game) {
    return {
        prefix: prefix,
        game: game,
        findFourFacing: FIRST_PLAYER_FACING,
        findFourChairs: FIND_FOUR_CHAIRS,
        gameScene: GAME_SCENES[game],
        walkTo: moveAtTable,
        lock: (scene, locked) => {
            ClientPenguin.getClient().movementLocked = locked;
        },
        sit: (pose) => ClientPenguin.getClient().setPose(pose, true, true),
        prompt: (scene, message, onConfirm) => {
            scene.sceneManager.launch(SCENE_GAME_PROMPT, { message: message, onConfirm: onConfirm });
        },
        sendGetTables: sendGetTablesPacket,
        sendJoinTable: sendJoinTablePacket,
        sendLeaveTable: sendLeaveTablePacket
    };
}

function moveAtTable(scene, x, y, onArrive) {
    walkToPoint(scene, x, y, onArrive);
    scene.tableWalk = scene.movementManager.getClientWalks();
}

function isTableWalk(scene) {
    return scene.tableWalk === scene.movementManager.getClientWalks();
}

export function setupTables(scene, prefix, art, game) {
    setupRoomTables(scene, createApi(prefix, game), art);
}

export function onTableClick(scene, tableTrigger) {
    walkToPoint(scene, tableTrigger.x, tableTrigger.y);
}

export function onTableTrigger(scene, id) {
    if(!isNewTriggerEntry(scene, `table${id}`) || isTableWalk(scene)) {
        return;
    }

    askJoinTable(scene, id);
}
