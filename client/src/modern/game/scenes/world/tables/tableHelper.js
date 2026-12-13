import { ClientPenguin } from "../../../penguin/clientPenguin";
import { askJoinTable, setupRoomTables } from "../../../../../shared/game/tables/roomTables.js";
import { sendGetTablesPacket, sendJoinTablePacket, sendLeaveTablePacket } from "../../../../network/packets/world/tablePacket";
import { isNewTriggerEntry } from "../triggers/triggerHelper";
import { walkToPoint } from "../walkHelper";
import { SCENE_GAME_FIND_FOUR, SCENE_GAME_MANCALA, SCENE_GAME_PROMPT, SCENE_GAME_TREASURE_HUNT } from "../../sceneNames";

const GAME_SCENES = { four: SCENE_GAME_FIND_FOUR, mancala: SCENE_GAME_MANCALA, treasurehunt: SCENE_GAME_TREASURE_HUNT };

// seat and done spots from the 2016 lodge/attic/book/shipquarters table clips, walk spots are the room triggers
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
    104: { walk: [1170, 793], seats: [[1112.6, 760.4], [1232.6, 832.4]], done: [[1072.6, 840.4], [1152.6, 892.4]], poses: ["bottom_right", "top_left"] },
    300: { walk: [520, 633], seats: [[495.1, 614], [569.1, 627.3]], done: [[429.9, 671.1], [520.9, 697.9]], poses: ["bottom_right", "bottom_left"] },
    301: { walk: [762, 667], seats: [[712.8, 640.3], [805, 640.2]], done: [[697.6, 720.8], [825.7, 719.8]], poses: ["bottom_right", "bottom_left"] },
    302: { walk: [998, 651], seats: [[944.4, 649.5], [1028.2, 631.6]], done: [[999.6, 705.6], [1088.4, 678.9]], poses: ["bottom_right", "bottom_left"] },
    303: { walk: [240, 759], seats: [[178.9, 739.7], [290.7, 753.8]], done: [[288.1, 699.8], [360.9, 733.1]], poses: ["right", "left"] },
    304: { walk: [487, 802], seats: [[442.4, 773.8], [556.2, 791.9]], done: [[501.6, 727.9], [586.4, 747.2]], poses: ["bottom_right", "bottom_left"] },
    305: { walk: [764, 825], seats: [[703.6, 802.8], [825.4, 800.9]], done: [[807, 754.9], [708.2, 754.2]], poses: ["bottom_right", "bottom_left"] },
    306: { walk: [1056, 803], seats: [[993.1, 803.7], [1090.9, 783.8]], done: [[950.3, 745.8], [1037.1, 733.1]], poses: ["bottom_right", "bottom_left"] },
    307: { walk: [1262, 729], seats: [[1214.2, 730.2], [1310, 714.3]], done: [[1147.4, 690.3], [1230.2, 673.6]], poses: ["right", "left"] }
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
