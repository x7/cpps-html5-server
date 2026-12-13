import { ClientPenguin } from "../../../penguin/clientPenguin.js";
import { closePrompt, showPrompt } from "../../prompt/promptHelper.js";
import { askJoinFourTable, setupFourTables } from "../../../../../shared/game/tables/fourTables.js";
import { sendGetTablesPacket, sendJoinTablePacket, sendLeaveTablePacket } from "../../../../network/packets/world/tablePacket.js";
import { SCENE_GAME_FIND_FOUR } from "../../sceneNames.js";

// seat and done spots from the Oct 2011 lodge/attic table clips
const TABLES = {
    200: { table: [600.9, 633.5], seats: [[539.4, 592.2], [649.5, 664.9]], done: [[474.9, 669.6], [591.3, 725.5]], poses: ["bottom_right", "top_left"] },
    201: { table: [860.9, 593.5], seats: [[804.4, 548.5], [904.6, 613.7]], done: [[750.6, 619.8], [872.3, 658.4]], poses: ["bottom_right", "top_left"] },
    202: { table: [480.9, 773.5], seats: [[496.3, 731.8], [393.4, 793.7]], done: [[547.4, 799.8], [425.7, 838.4]], poses: ["bottom_left", "top_right"] },
    203: { table: [800.9, 773.5], seats: [[744.4, 728.5], [844.6, 793.7]], done: [[690.6, 799.8], [812.3, 838.4]], poses: ["bottom_right", "top_left"] },
    204: { table: [1140.9, 813.5], seats: [[1071.8, 824.6], [1201, 772.2]], done: [[1110.4, 875.7], [1239.8, 855.7]], poses: ["top_right", "bottom_left"] },
    205: { table: [600.9, 513.5], seats: [[539.4, 472.2], [649.5, 544.9]], done: [[474.9, 549.6], [591.3, 605.5]], poses: ["bottom_right", "top_left"] },
    206: { table: [620.9, 793.5], seats: [[636.3, 751.8], [533.4, 813.7]], done: [[687.4, 819.8], [565.7, 858.4]], poses: ["bottom_left", "top_right"] },
    207: { table: [1020.9, 813.5], seats: [[951.8, 824.6], [1081, 772.2]], done: [[990.4, 875.7], [1119.8, 855.7]], poses: ["top_right", "bottom_left"] }
};

function createApi(prefix) {
    return {
        prefix: prefix,
        tables: TABLES,
        gameScene: SCENE_GAME_FIND_FOUR,
        walkTo: (scene, x, y, onArrive) => scene.roomMouseMovement.walkTo(x, y, onArrive),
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

export function setupTables(scene, prefix, art) {
    setupFourTables(scene, createApi(prefix), art);
}

export function onTableClick(scene, id) {
    if(scene.activeTable != null) {
        return;
    }

    const [x, y] = TABLES[id].table;
    scene.roomMouseMovement.walkTo(x, y, () => askJoinFourTable(scene, id));
}
