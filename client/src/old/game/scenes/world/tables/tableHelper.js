import { ClientPenguin } from "../../../penguin/clientPenguin.js";
import { closePrompt, showPrompt } from "../../prompt/promptHelper.js";
import { askJoinTable, setupRoomTables } from "../../../../../shared/game/tables/roomTables.js";
import { sendGetTablesPacket, sendJoinTablePacket, sendLeaveTablePacket } from "../../../../network/packets/world/tablePacket.js";
import { SCENE_GAME_FIND_FOUR, SCENE_GAME_MANCALA, SCENE_GAME_TREASURE_HUNT } from "../../sceneNames.js";

const GAME_SCENES = { four: SCENE_GAME_FIND_FOUR, mancala: SCENE_GAME_MANCALA, treasurehunt: SCENE_GAME_TREASURE_HUNT };

const FIND_FOUR_CHAIRS = { sideways: 55, upright: 32, floor: 18 };

const FIRST_PLAYER_FACING = {
    200: "bottom_right",
    201: "bottom_right",
    202: "bottom_left",
    203: "bottom_right",
    204: "top_right",
    205: "bottom_right",
    206: "bottom_left",
    207: "top_right"
};

function createApi(prefix, game) {
    return {
        prefix: prefix,
        game: game,
        findFourFacing: FIRST_PLAYER_FACING,
        findFourChairs: FIND_FOUR_CHAIRS,
        gameScene: GAME_SCENES[game],
        walkTo: (scene, x, y, onArrive) => scene.roomMouseMovement.walkTo(x, y, onArrive ?? (() => {})),
        lock: (scene, locked) => {
            scene.roomMouseMovement.locked = locked;
        },
        sit: (pose) => ClientPenguin.getClient().sitDown(pose),
        prompt: (scene, message, onConfirm) => {
            showPrompt("question", message, null, () => {
                closePrompt();
                onConfirm();
            });
        },
        sendGetTables: sendGetTablesPacket,
        sendJoinTable: sendJoinTablePacket,
        sendLeaveTable: sendLeaveTablePacket
    };
}

export function setupTables(scene, prefix, art, game) {
    setupRoomTables(scene, createApi(prefix, game), art);
}

export function onTableClick(scene, id) {
    if(scene.activeTable != null) {
        return;
    }

    const { x, y } = scene.roomTables[id].middle;
    scene.roomMouseMovement.walkTo(x, y, () => askJoinTable(scene, id));
}

export function onTableTrigger(scene, id) {
    askJoinTable(scene, id);
}
