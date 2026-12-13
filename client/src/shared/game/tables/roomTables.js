import { ASSET_TYPES } from '../assets/assetTypes.js';

const TABLES_ATLAS = "tables";
const PROMPTS = {
    four: "Would you like to play\nFind Four?",
    mancala: "Would you like to play\nMancala?",
    treasurehunt: "Would you like to \ndig for treasure?"
};

export function preloadTables(scene) {
    scene.assetManager.load({
        scene: scene,
        type: ASSET_TYPES.MULTIATLAS,
        name: TABLES_ATLAS,
        paths: ["/shared/assets/games/tables/tables.json"]
    });
}

// some converted rooms have the idle table at the wrong size, the atlas has a fixed one for those
function fixIdleTable(scene, idle, frame) {
    if(!scene.textures.get(TABLES_ATLAS).has(frame)) {
        return;
    }

    idle.setTexture(TABLES_ATLAS, frame);
    idle.setPosition(0, 0);
    idle.setScale(1);
}

// art maps a table id to the room object that gets swapped for the full board
export function setupRoomTables(scene, api, art) {
    scene.tableApi = api;
    scene.roomTables = {};
    scene.activeTable = null;
    for(const [id, idle] of Object.entries(art)) {
        fixIdleTable(scene, idle, `${api.prefix}${id}_idle`);
        const full = scene.add.image(0, 0, TABLES_ATLAS, `${api.prefix}${id}`);
        full.setOrigin(0, 0);
        full.setDepth(idle.depth);
        full.visible = false;
        scene.roomTables[id] = { ...api.tables[id], idle, full };
    }

    scene.events.once("shutdown", () => {
        scene.roomTables = null;
        api.lock(scene, false);
        scene.sceneManager.stop(api.gameScene);
    });

    api.sendGetTables(scene.scene.key);
}

export function updateRoomTable(scene, id, count) {
    const table = scene.roomTables?.[id];
    if(table == null) {
        return;
    }

    table.full.visible = count >= 2;
    table.idle.visible = count < 2;
}

export function askJoinTable(scene, id) {
    if(scene.roomTables?.[id] == null || scene.activeTable != null) {
        return;
    }

    const api = scene.tableApi;
    api.prompt(scene, PROMPTS[api.game], () => api.sendJoinTable(Number(id)));
}

export function onJoinTable(scene, packet) {
    const api = scene.tableApi;
    const table = scene.roomTables?.[packet.table];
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

export function leaveRoomTable(scene, sendLeave) {
    const api = scene.tableApi;
    const active = scene.activeTable;
    if(active == null) {
        return;
    }

    scene.activeTable = null;
    api.lock(scene, false);
    if(sendLeave) {
        api.sendLeaveTable();
    }

    const table = scene.roomTables?.[active.id];
    if(active.seat < 0 || table == null) {
        return;
    }

    const [x, y] = table.done[active.seat];
    api.walkTo(scene, x, y, null);
}

export function createTableGameQueues(getScene, parse) {
    return {
        "table_update": (response) => getScene()?.receiveUpdate(parse(response.body)),
        "table_start": (response) => getScene()?.receiveStart(parse(response.body)),
        "table_move": (response) => getScene()?.receiveMove(parse(response.body)),
        "table_over": (response) => getScene()?.receiveOver(parse(response.body)),
        "table_close": (response) => getScene()?.receiveClose(parse(response.body))
    };
}
