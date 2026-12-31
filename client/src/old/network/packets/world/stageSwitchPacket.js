import { sendGatewayPacket } from "../packetUtil.js";
import { PACKET_STAGE_SWITCH } from "../../packetTypes.js";

export function sendStageSwitchPacket(number) {
    sendGatewayPacket(PACKET_STAGE_SWITCH, { "switch": number });
}
