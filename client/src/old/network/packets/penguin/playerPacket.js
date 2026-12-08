import { showPlayerCard } from '../../../game/scenes/interfaces/playercard/playerCardHelper.js';
import { PACKET_GET_PLAYER } from '../../packetTypes.js';
import { parsePacket, sendGatewayPacket } from '../packetUtil.js';

export function sendGetPlayerPacket(username) {
    sendGatewayPacket(PACKET_GET_PLAYER, { "target": username });
}

export function receivePlayerPacket(response) {
    const packet = parsePacket(response.body);
    showPlayerCard(packet);
}
