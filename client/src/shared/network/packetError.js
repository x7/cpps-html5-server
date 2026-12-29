const NOT_MEMBER = "not_member";

export function createPacketErrorReceiver({ waitingPackets, parsePacket, isErrorOpen, showMembersOnly, displayError }) {
    return (response) => {
        const packet = parsePacket(response.body);
        const waiting = waitingPackets[packet.packet_type];
        if(waiting?.isWaiting()) {
            waiting.receive(response);
            return;
        }

        if(packet.errorKey === NOT_MEMBER) {
            showMembersOnly();
            return;
        }

        if(!isErrorOpen()) {
            displayError({ key: packet.errorKey });
        }
    };
}
