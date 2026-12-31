import { ASSET_TYPES } from '../assets/assetTypes.js';
import { TABLE_RECEIVERS } from '../scenes/games/tables/tableGameHelper.js';
import { getTableMiddle, getTableSeats } from './tableSeats.js';

const TABLES_ATLAS = "tables";
const PROMPTS = {
    four: "Would you like to play\nFind Four?",
    mancala: "Would you like to play\nMancala?",
    treasurehunt: "Would you like to \ndig for treasure?"
};

// moves that come in while the game is still loading
let earlyMessages = null;

export function preloadTables(scene) {
    scene.assetManager.load({
        scene: scene,
        type: ASSET_TYPES.MULTIATLAS,
        name: TABLES_ATLAS,
        paths: ["/shared/assets/games/tables/tables.json"]
    });
}

function fixIdleTable(scene, idle, frame) {
    if(!scene.textures.get(TABLES_ATLAS).has(frame)) {
        return;
    }

    idle.setTexture(TABLES_ATLAS, frame);
    idle.setPosition(0, 0);
    idle.setScale(1);
}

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

        const middle = getTableMiddle(full);
        const seats = getTableSeats(api.game, middle, api.findFourFacing[id], api.findFourChairs);
        scene.roomTables[id] = { idle, full, middle, seats };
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
        const { x, y, facing } = table.seats[packet.seat];
        api.walkTo(scene, x, y, () => api.sit(facing));
    }

    api.lock(scene, true);
    earlyMessages = [];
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

    const { x, y } = getLeaveSpot(scene, table.seats[active.seat]);
    api.walkTo(scene, x, y, null);
}

function getLeaveSpot(scene, { x, y, walkAway }) {
    if(scene.collisionMap == null || scene.collisionMap.isWalkable(walkAway.x, walkAway.y)) {
        return walkAway;
    }

    return { x: x * 2 - walkAway.x, y: y * 2 - walkAway.y };
}

export function receiveEarlyMessages(scene) {
    const messages = earlyMessages ?? [];
    earlyMessages = null;
    messages.forEach((receive) => receive(scene));
}

export function createTableGameQueues(getScene, parse) {
    const queues = {};
    for(const [queue, receive] of Object.entries(TABLE_RECEIVERS)) {
        queues[queue] = (response) => {
            const packet = parse(response.body);
            const scene = getScene();
            if(scene == null) {
                earlyMessages?.push((openedScene) => receive(openedScene, packet));
                return;
            }

            receive(scene, packet);
        };
    }

    return queues;
}
