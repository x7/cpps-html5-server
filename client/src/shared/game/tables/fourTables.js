import { ASSET_TYPES } from '../assets/assetTypes.js';

const TABLES_ATLAS = "findfour_tables";
const FOUR_PROMPT = "Would you like to play\nFind Four?";

export function preloadFourTables(scene) {
    scene.assetManager.load({
        scene: scene,
        type: ASSET_TYPES.MULTIATLAS,
        name: TABLES_ATLAS,
        paths: ["/shared/assets/games/findfour/findfour_tables.json"]
    });
}

// art maps a table id to the room object that gets swapped for the full board
export function setupFourTables(scene, api, art) {
    scene.fourApi = api;
    scene.fourTables = {};
    scene.activeTable = null;
    for(const [id, idle] of Object.entries(art)) {
        const full = scene.add.image(0, 0, TABLES_ATLAS, `${api.prefix}${id}`);
        full.setOrigin(0, 0);
        full.setDepth(idle.depth);
        full.visible = false;
        scene.fourTables[id] = { ...api.tables[id], idle, full };
    }

    scene.events.once("shutdown", () => {
        scene.fourTables = null;
        api.lock(scene, false);
        scene.sceneManager.stop(api.gameScene);
    });

    api.sendGetTables(scene.scene.key);
}

export function updateFourTable(scene, id, count) {
    const table = scene.fourTables?.[id];
    if(table == null) {
        return;
    }

    table.full.visible = count >= 2;
    table.idle.visible = count < 2;
}

export function askJoinFourTable(scene, id) {
    if(scene.fourTables?.[id] == null || scene.activeTable != null) {
        return;
    }

    scene.fourApi.prompt(scene, FOUR_PROMPT, () => scene.fourApi.sendJoinTable(Number(id)));
}

export function onJoinFourTable(scene, packet) {
    const api = scene.fourApi;
    const table = scene.fourTables?.[packet.table];
    if(table == null || scene.activeTable != null) {
        return;
    }

    scene.activeTable = { id: packet.table, seat: packet.seat };
    if(packet.seat >= 0) {
        const [x, y] = table.seats[packet.seat];
        api.walkTo(scene, x, y, () => api.sit(table.poses[packet.seat]));
    }

    api.lock(scene, true);
    scene.sceneManager.launch(api.gameScene, { room: scene, ...packet });
}

export function leaveFourTable(scene, sendLeave) {
    const api = scene.fourApi;
    const active = scene.activeTable;
    if(active == null) {
        return;
    }

    scene.activeTable = null;
    api.lock(scene, false);
    if(sendLeave) {
        api.sendLeaveTable();
    }

    const table = scene.fourTables?.[active.id];
    if(active.seat < 0 || table == null) {
        return;
    }

    const [x, y] = table.done[active.seat];
    api.walkTo(scene, x, y, null);
}

export function createFourGameQueues(getScene, parse) {
    return {
        "table_update": (response) => getScene()?.receiveUpdate(parse(response.body)),
        "table_start": () => getScene()?.receiveStart(),
        "table_move": (response) => getScene()?.receiveMove(parse(response.body)),
        "table_over": (response) => getScene()?.receiveOver(parse(response.body)),
        "table_close": (response) => getScene()?.receiveClose(parse(response.body))
    };
}
