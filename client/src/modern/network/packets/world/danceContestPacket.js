import { PACKET_DANCE_CONTEST } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { getOpenScene } from "../../../game/scenes/sceneHelper.js";
import { SCENE_GAME_DANCE_CONTEST } from "../../../game/scenes/sceneNames.js";

export function receiveDanceContestPacket(response) {
    getOpenScene(SCENE_GAME_DANCE_CONTEST)?.receiveFloor(parsePacket(response.body));
}

export function sendDanceContestPacket(data) {
    sendGatewayPacket(PACKET_DANCE_CONTEST, data);
}
