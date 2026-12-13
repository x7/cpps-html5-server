import { ClientPenguin } from "../../../penguin/clientPenguin.js";
import { closePrompt, showPrompt } from "../../prompt/promptHelper.js";
import { askJoinTable, setupRoomTables } from "../../../../../shared/game/tables/roomTables.js";
import { sendGetTablesPacket, sendJoinTablePacket, sendLeaveTablePacket } from "../../../../network/packets/world/tablePacket.js";
import { SCENE_GAME_FIND_FOUR, SCENE_GAME_MANCALA, SCENE_GAME_TREASURE_HUNT } from "../../sceneNames.js";

const GAME_SCENES = { four: SCENE_GAME_FIND_FOUR, mancala: SCENE_GAME_MANCALA, treasurehunt: SCENE_GAME_TREASURE_HUNT };

// seat and done spots from the Oct 2011 lodge/attic/book/shipquarters table clips
const TABLES = {
    200: { table: [600.9, 633.5], seats: [[539.4, 592.2], [649.5, 664.9]], done: [[474.9, 669.6], [591.3, 725.5]], poses: ["bottom_right", "top_left"] },
    201: { table: [860.9, 593.5], seats: [[804.4, 548.5], [904.6, 613.7]], done: [[750.6, 619.8], [872.3, 658.4]], poses: ["bottom_right", "top_left"] },
    202: { table: [480.9, 773.5], seats: [[496.3, 731.8], [393.4, 793.7]], done: [[547.4, 799.8], [425.7, 838.4]], poses: ["bottom_left", "top_right"] },
    203: { table: [800.9, 773.5], seats: [[744.4, 728.5], [844.6, 793.7]], done: [[690.6, 799.8], [812.3, 838.4]], poses: ["bottom_right", "top_left"] },
    204: { table: [1140.9, 813.5], seats: [[1071.8, 824.6], [1201, 772.2]], done: [[1110.4, 875.7], [1239.8, 855.7]], poses: ["top_right", "bottom_left"] },
    205: { table: [600.9, 513.5], seats: [[539.4, 472.2], [649.5, 544.9]], done: [[474.9, 549.6], [591.3, 605.5]], poses: ["bottom_right", "top_left"] },
    206: { table: [620.9, 793.5], seats: [[636.3, 751.8], [533.4, 813.7]], done: [[687.4, 819.8], [565.7, 858.4]], poses: ["bottom_left", "top_right"] },
    207: { table: [1020.9, 813.5], seats: [[951.8, 824.6], [1081, 772.2]], done: [[990.4, 875.7], [1119.8, 855.7]], poses: ["top_right", "bottom_left"] },
    100: { table: [642.6, 449.4], seats: [[582.6, 409.4], [702.6, 481.4]], done: [[542.6, 489.4], [622.6, 541.4]], poses: ["bottom_right", "top_left"] },
    101: { table: [942.6, 449.4], seats: [[882.6, 409.4], [1002.6, 481.4]], done: [[842.6, 489.4], [922.6, 541.4]], poses: ["bottom_right", "top_left"] },
    102: { table: [422.6, 649.4], seats: [[362.6, 609.4], [482.6, 681.4]], done: [[322.6, 689.4], [402.6, 741.4]], poses: ["bottom_right", "top_left"] },
    103: { table: [795.3, 684.5], seats: [[735.2, 644.4], [855.2, 716.4]], done: [[695.2, 724.4], [775.2, 776.4]], poses: ["bottom_right", "top_left"] },
    104: { table: [1202.6, 749.4], seats: [[1142.6, 709.4], [1262.6, 781.4]], done: [[1102.6, 789.4], [1182.6, 841.4]], poses: ["bottom_right", "top_left"] },
    300: { table: [508.9, 600.8], seats: [[495.1, 614], [569.1, 627.3]], done: [[429.9, 671.1], [520.9, 697.9]], poses: ["bottom_right", "bottom_left"] },
    301: { table: [757.7, 633.1], seats: [[712.8, 640.3], [805, 640.2]], done: [[697.6, 720.8], [825.7, 719.8]], poses: ["bottom_right", "bottom_left"] },
    302: { table: [985.7, 621.1], seats: [[944.4, 649.5], [1028.2, 631.6]], done: [[999.6, 705.6], [1088.4, 678.9]], poses: ["bottom_right", "bottom_left"] },
    303: { table: [232.2, 713.3], seats: [[178.9, 739.7], [290.7, 753.8]], done: [[288.1, 699.8], [360.9, 733.1]], poses: ["right", "left"] },
    304: { table: [489.7, 745.4], seats: [[442.4, 773.8], [556.2, 791.9]], done: [[501.6, 727.9], [586.4, 747.2]], poses: ["bottom_right", "bottom_left"] },
    305: { table: [760.9, 786.4], seats: [[703.6, 802.8], [825.4, 800.9]], done: [[807, 754.9], [708.2, 754.2]], poses: ["bottom_right", "bottom_left"] },
    306: { table: [1040.4, 755.3], seats: [[993.1, 803.7], [1090.9, 783.8]], done: [[950.3, 745.8], [1037.1, 733.1]], poses: ["bottom_right", "bottom_left"] },
    307: { table: [1257.5, 691.8], seats: [[1214.2, 730.2], [1310, 714.3]], done: [[1147.4, 690.3], [1230.2, 673.6]], poses: ["right", "left"] }
};

function createApi(prefix, game) {
    return {
        prefix: prefix,
        game: game,
        tables: TABLES,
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

    const [x, y] = TABLES[id].table;
    scene.roomMouseMovement.walkTo(x, y, () => askJoinTable(scene, id));
}

export function onTableTrigger(scene, id) {
    askJoinTable(scene, id);
}
