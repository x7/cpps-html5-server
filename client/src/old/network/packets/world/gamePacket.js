import { PACKET_GAME_CHECKPOINT, PACKET_GAME_OVER, PACKET_GET_GAME_SAVE, PACKET_JOIN_GAME, PACKET_SAVE_GAME } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { runAfterRoomJoin, sendJoinRoomPacket } from "./joinRoomPacket.js";
import { createMinigameFlow } from "../../../../shared/game/minigames/minigameFlow.js";
import { setMinigameFlow } from "../../../game/scenes/games/gameHelper.js";
import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { getSceneManager } from "../../../main.js";
import { showScene } from "../../../game/scenes/sceneHelper.js";
import { SCENE_END_GAME } from "../../../game/scenes/sceneNames.js";

export function sendJoinGamePacket(game) {
    sendGatewayPacket(PACKET_JOIN_GAME, { "game": game });
}

export function sendGameOverPacket(score) {
    sendGatewayPacket(PACKET_GAME_OVER, { "score": score });
}

export function sendGameCheckpointPacket(played, earned, moves) {
    sendGatewayPacket(PACKET_GAME_CHECKPOINT, { "played": played, "earned": earned, "moves": moves });
}

export function sendGetGameSavePacket(game) {
    sendGatewayPacket(PACKET_GET_GAME_SAVE, { "game": game });
}

export function sendSaveGamePacket(game, progress) {
    sendGatewayPacket(PACKET_SAVE_GAME, { "game": game, "progress": progress });
}

const minigames = createMinigameFlow({
    sendJoinGame: sendJoinGamePacket,
    sendGameOver: sendGameOverPacket,
    sendCheckpoint: sendGameCheckpointPacket,
    sendGetGameSave: sendGetGameSavePacket,
    sendSaveGame: sendSaveGamePacket,
    joinRoom: (room, x, y) => sendJoinRoomPacket(room, x, y),
    getCurrentRoom: () => ClientPenguin.getClient().getCurrentRoom(),
    setCurrentRoom: (room) => ClientPenguin.getClient().setCurrentRoom(room),
    setCoins: (coins) => ClientPenguin.getClient().setCoins(coins),
    isActive: (key) => getSceneManager().isActive(key),
    getScene: (key) => getSceneManager().get(key),
    showEndScreen: (packet, game, onClose) => showScene(SCENE_END_GAME, { packet: packet, game: game, onClose: onClose }),
    afterRoomJoin: runAfterRoomJoin,
    endsInGame: true
});

setMinigameFlow(minigames);

export function receiveGameOverPacket(response) {
    minigames.receive(parsePacket(response.body));
}

export function receiveCardStampsPacket(response) {
    minigames.receiveCardStamps(parsePacket(response.body));
}

export function receiveGameSavePacket(response) {
    minigames.receiveProgress(parsePacket(response.body));
}

export const GAME_QUEUES = {
    "game_over": receiveGameOverPacket,
    "game_save": receiveGameSavePacket,
    "card_stamps": receiveCardStampsPacket
};
