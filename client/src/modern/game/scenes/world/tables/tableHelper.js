import { ClientPenguin } from "../../../penguin/clientPenguin";
import { askJoinTable, setupRoomTables } from "../../../../../shared/game/tables/roomTables.js";
import { sendGetTablesPacket, sendJoinTablePacket, sendLeaveTablePacket } from "../../../../network/packets/world/tablePacket";
import { isNewTriggerEntry } from "../triggers/triggerHelper";
import { walkToPoint } from "../walkHelper";
import { SCENE_GAME_FIND_FOUR, SCENE_GAME_MANCALA, SCENE_GAME_PROMPT } from "../../sceneNames";

const GAME_SCENES = { four: SCENE_GAME_FIND_FOUR, mancala: SCENE_GAME_MANCALA };

// seat and done spots from the 2016 lodge/attic/book table clips, walk spots are the room triggers
const TABLES = {
    200: { walk: [234, 658], seats: [[167.3, 637.9], [333.4, 549.8]], done: [[431.4, 585.9], [392.7, 553.5]], poses: ["top_right", "bottom_left"] },
    201: { walk: [345, 754], seats: [[303.3, 742.9], [437.4, 639.8]], done: [[449.4, 586.9], [404.7, 818.5]], poses: ["top_right", "bottom_left"] },
    202: { walk: [585, 756], seats: [[625.3, 755.3], [500.3, 640.1]], done: [[525.8, 552], [589.5, 553.6]], poses: ["top_left", "bottom_right"] },
    203: { walk: [694, 683], seats: [[744.8, 683], [604.9, 586.9]], done: [[760.7, 545], [799.4, 604.6]], poses: ["top_left", "bottom_right"] },
    205: { walk: [969, 587], seats: [[927.1, 538.8], [1056.3, 486.4]], done: [[965.7, 589.9], [1095.1, 569.9]], poses: ["bottom_right", "top_left"] },
    206: { walk: [839, 725], seats: [[915.6, 607], [774.7, 682.9]], done: [[778.2, 593.1], [902, 714.6]], poses: ["bottom_left", "top_right"] },
    207: { walk: [1127, 721], seats: [[1042.7, 648.5], [1183.6, 724.4]], done: [[1180.1, 634.6], [1056.3, 756.1]], poses: ["top_right", "bottom_left"] },
    100: { walk: [1118, 645], seats: [[1060.8, 617.4], [1180.8, 689.4]], done: [[1020.8, 697.4], [1100.8, 749.4]], poses: ["bottom_right", "top_left"] },
    101: { walk: [1243, 560], seats: [[1183.8, 529.4], [1303.8, 601.4]], done: [[1143.8, 609.4], [1223.8, 661.4]], poses: ["bottom_right", "top_left"] },
    103: { walk: [1285, 679], seats: [[1226.4, 647.6], [1346.4, 719.6]], done: [[1186.4, 727.6], [1266.4, 779.6]], poses: ["bottom_right", "top_left"] },
    104: { walk: [1170, 793], seats: [[1112.6, 760.4], [1232.6, 832.4]], done: [[1072.6, 840.4], [1152.6, 892.4]], poses: ["bottom_right", "top_left"] }
};

function createApi(prefix, game) {
    return {
        prefix: prefix,
        game: game,
        tables: TABLES,
        gameScene: GAME_SCENES[game],
        walkTo: walkToPoint,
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

export function setupTables(scene, prefix, art, game) {
    setupRoomTables(scene, createApi(prefix, game), art);
}

export function onTableClick(scene, id) {
    const [x, y] = TABLES[id].walk;
    walkToPoint(scene, x, y);
}

export function onTableTrigger(scene, id) {
    if(!isNewTriggerEntry(scene, `table${id}`)) {
        return;
    }

    askJoinTable(scene, id);
}
