import { ClientPenguin } from "../../../penguin/clientPenguin.js";
import { closePrompt, showPrompt } from "../../prompt/promptHelper.js";
import { sendGetWaddlesPacket, sendJoinWaddlePacket, sendLeaveWaddlePacket } from "../../../../network/packets/world/waddlePacket.js";
import { SCENE_GAME_CARD_JITSU, SCENE_GAME_SLED_RACING, SCENE_INTERFACE_WADDLE } from "../../sceneNames.js";
import { launchLoadingScene } from "../../../../../shared/game/scenes/loadingHelper.js";

const WADDLES = {
    100: { game: "sled", pose: "bottom_left", seats: [[260, 509], [316, 539], [372, 577], [432, 607]], done: [[351, 444], [411, 464], [471, 484], [531, 504]] },
    101: { game: "sled", pose: "bottom_left", seats: [[562, 657], [614, 696], [703, 694]], done: [[606, 572], [670, 584], [738, 600]] },
    102: { game: "sled", pose: "down", seats: [[852, 737], [952, 740]], done: [[850, 624], [956, 624]] },
    103: { game: "sled", pose: "bottom_right", seats: [[1102, 667], [1162, 626]], done: [[974, 598], [1072, 548]] },
    200: { game: "card", pose: ["right", "left"], seats: [[555.8, 689.8], [687.2, 689.7]], done: [[566.1, 634.6], [666.1, 634.6]] },
    201: { game: "card", pose: ["right", "left"], seats: [[859.3, 690.8], [990.7, 690.7]], done: [[879.6, 634.6], [969.6, 634.6]] },
    202: { game: "card", pose: ["right", "left"], seats: [[303, 797.6], [434.4, 797.5]], done: [[327.3, 735.4], [427.3, 735.4]] },
    203: { game: "card", pose: ["right", "left"], seats: [[1112, 797.6], [1243.4, 797.5]], done: [[1119.3, 734.4], [1219.3, 734.4]] }
};

const GAMES = {
    sled: { scene: SCENE_GAME_SLED_RACING, title: "Sled Racing", prompt: "Would you like to join this\nSled race?" },
    card: { scene: SCENE_GAME_CARD_JITSU, title: "Card-Jitsu", prompt: "Would you like to play\nCard-Jitsu?", loading: "Loading Card-Jitsu" }
};

export function setupWaddles(scene, seatImages) {
    scene.waddleSeats = seatImages;
    scene.waddles = {};
    scene.activeWaddle = null;
    scene.leftForGame = false;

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
    (scene.waddleSeats[id] ?? []).forEach((image, idx) => {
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
        ClientPenguin.getClient().sitDown(getSeatPose(waddle, seat));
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

    scene.leftForGame = true;
    ClientPenguin.getClient().setCurrentRoom(null);
    if(info.loading != null) {
        launchLoadingScene(scene.sceneManager, info.loading);
    }

    scene.sceneManager.launch(info.scene, { room: scene.scene.key, waddle: packet.waddle, seat: packet.seat, mode: packet.mode, players: packet.players });
}

export function getWaddleTitle(id) {
    return GAMES[WADDLES[id].game].title;
}

function getSeatPose(waddle, seat) {
    if(Array.isArray(waddle.pose)) {
        return waddle.pose[seat];
    }

    return waddle.pose;
}
