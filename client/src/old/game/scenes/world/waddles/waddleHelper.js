import { ClientPenguin } from "../../../penguin/clientPenguin.js";
import { closePrompt, showPrompt } from "../../prompt/promptHelper.js";
import { sendGetWaddlesPacket, sendJoinWaddlePacket, sendLeaveWaddlePacket } from "../../../../network/packets/world/waddlePacket.js";
import { SCENE_GAME_SLED_RACING, SCENE_INTERFACE_WADDLE } from "../../sceneNames.js";

const WADDLES = {
    100: { game: "sled", pose: "bottom_left", seats: [[260, 509], [316, 539], [372, 577], [432, 607]], done: [[351, 444], [411, 464], [471, 484], [531, 504]] },
    101: { game: "sled", pose: "bottom_left", seats: [[562, 657], [614, 696], [703, 694]], done: [[606, 572], [670, 584], [738, 600]] },
    102: { game: "sled", pose: "down", seats: [[852, 737], [952, 740]], done: [[850, 624], [956, 624]] },
    103: { game: "sled", pose: "bottom_right", seats: [[1102, 667], [1162, 626]], done: [[974, 598], [1072, 548]] }
};

const GAMES = {
    sled: { scene: SCENE_GAME_SLED_RACING, title: "Sled Racing", prompt: "Would you like to join this\nSled race?" }
};

export function setupWaddles(scene, seatImages) {
    scene.waddleSeats = seatImages;
    scene.waddles = {};
    scene.activeWaddle = null;

    scene.events.once("shutdown", () => {
        scene.sceneManager.stop(SCENE_INTERFACE_WADDLE);
    });

    sendGetWaddlesPacket(scene.scene.key);
}

export function onWaddleTrigger(scene, id) {
    const seats = scene.waddles[id];
    if(scene.activeWaddle != null || seats == null || !seats.includes(null)) {
        return;
    }

    showPrompt("question", GAMES[WADDLES[id].game].prompt, null, () => {
        closePrompt();
        sendJoinWaddlePacket(id);
    });
}

export function updateWaddle(scene, id, seats) {
    if(scene.waddleSeats == null) {
        return;
    }

    scene.waddles[id] = seats;
    scene.waddleSeats[id].forEach((image, idx) => {
        image.visible = seats[idx] != null;
    });

    if(scene.sceneManager.isActive(SCENE_INTERFACE_WADDLE)) {
        scene.sceneManager.get(SCENE_INTERFACE_WADDLE).refresh();
    }
}

export function onJoinWaddle(scene, id, seat) {
    if(seat < 0 || scene.waddleSeats == null) {
        return;
    }

    const waddle = WADDLES[id];
    const [x, y] = waddle.seats[seat];
    scene.activeWaddle = { id, seat };
    scene.roomMouseMovement.locked = true;
    scene.roomMouseMovement.walkTo(x, y, () => {
        ClientPenguin.getClient().sitDown(waddle.pose);
    });

    scene.sceneManager.launch(SCENE_INTERFACE_WADDLE, { room: scene, waddle: id });
}

export function leaveWaddle(scene) {
    const active = scene.activeWaddle;
    if(active == null) {
        return;
    }

    const [x, y] = WADDLES[active.id].done[active.seat];
    scene.activeWaddle = null;
    scene.roomMouseMovement.locked = false;
    sendLeaveWaddlePacket();
    scene.roomMouseMovement.walkTo(x, y, () => {});
}

export function onStartWaddle(scene, packet) {
    const info = GAMES[packet.game];
    scene.activeWaddle = null;
    scene.roomMouseMovement.locked = false;
    scene.sceneManager.stop(SCENE_INTERFACE_WADDLE);

    ClientPenguin.getClient().setCurrentRoom(null);
    scene.sceneManager.launch(info.scene, { room: scene.scene.key, waddle: packet.waddle, seat: packet.seat, players: packet.players });
}

export function getWaddleTitle(id) {
    return GAMES[WADDLES[id].game].title;
}
