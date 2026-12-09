import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { getOpenScene } from "../../../game/scenes/sceneHelper.js";
import { SCENE_INTERFACE, SCENE_INTERFACE_MAIL, SCENE_INTERFACE_POSTCARDS } from "../../../game/scenes/sceneNames.js";
import { showNewMail } from "../../../game/scenes/interfaces/interfaceHelper.js";
import { addMail, countUnread, showMail } from "../../../../shared/game/scenes/mail/mailHelper.js";
import { showSendResult } from "../../../../shared/game/scenes/mail/postcardBookHelper.js";
import { PACKET_DELETE_MAIL, PACKET_DELETE_MAIL_FROM, PACKET_GET_MAIL, PACKET_READ_MAIL, PACKET_SEND_MAIL } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";

let unreadMail = 0;

export function getUnreadMail() {
    return unreadMail;
}

export function setUnreadMail(count) {
    const bounce = count > unreadMail;
    unreadMail = count;

    const hud = getOpenScene(SCENE_INTERFACE);
    if(hud != null) {
        showNewMail(hud, count, bounce);
    }
}

export function sendGetMailPacket() {
    sendGatewayPacket(PACKET_GET_MAIL);
}

export function sendMailPacket(username, postcardId) {
    sendGatewayPacket(PACKET_SEND_MAIL, { "target": username, "postcard_id": postcardId });
}

export function sendDeleteMailPacket(mailId) {
    sendGatewayPacket(PACKET_DELETE_MAIL, { "mail_id": mailId });
}

export function sendDeleteMailFromPacket(senderId) {
    sendGatewayPacket(PACKET_DELETE_MAIL_FROM, { "sender_id": senderId });
}

export function sendReadMailPacket(mailId) {
    sendGatewayPacket(PACKET_READ_MAIL, { "mail_id": mailId });
}

export function receiveMailPacket(response) {
    const mail = parsePacket(response.body).mail;
    setUnreadMail(countUnread(mail));

    const inbox = getOpenScene(SCENE_INTERFACE_MAIL);
    if(inbox == null) {
        return;
    }

    showMail(inbox, mail);
}

export function receiveNewMailPacket(response) {
    setUnreadMail(unreadMail + 1);

    const inbox = getOpenScene(SCENE_INTERFACE_MAIL);
    if(inbox == null || inbox.mail == null) {
        return;
    }

    addMail(inbox, parsePacket(response.body));
}

export function receiveSendMailPacket(response) {
    const packet = parsePacket(response.body);
    ClientPenguin.getClient().setCoins(packet.coins);

    const book = getOpenScene(SCENE_INTERFACE_POSTCARDS);
    if(book == null) {
        return;
    }

    showSendResult(book, packet);
}
