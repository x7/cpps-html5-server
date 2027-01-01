import { createPacketErrorReceiver } from "../../../../shared/network/packetError.js";
import { showMembersOnly } from "../../../../shared/game/membership/membership.js";
import { displayError } from "../../../game/scenes/error/errorHelper.js";
import { SCENE_ERROR } from "../../../game/scenes/sceneNames.js";
import { getSceneManager } from "../../../main.js";
import { PACKET_GET_BOOK_QUESTION, PACKET_JOIN_ROOM, PACKET_JOIN_SERVER, PACKET_NAME_REDEMPTION_PUFFLE, PACKET_PICK_BOOK_ITEMS, PACKET_PICK_GOLDEN_REWARD, PACKET_REDEEM_CODE, PACKET_SEND_BOOK_ANSWER } from "../../packetTypes.js";
import { isWaitingForRedemption, receiveBookQuestionPacket, receiveRedeemPacket, receiveRedemptionPufflePacket } from "../penguin/redemptionPacket.js";
import { parsePacket } from "../packetUtil.js";
import { isJoiningRoom, receiveJoinRoomPacket } from "./joinRoomPacket.js";
import { isJoiningServer, receiveJoinServerPacket } from "./joinServerPacket.js";

const WAITING_PACKETS = {
    [PACKET_JOIN_SERVER]: { isWaiting: isJoiningServer, receive: receiveJoinServerPacket },
    [PACKET_JOIN_ROOM]: { isWaiting: isJoiningRoom, receive: receiveJoinRoomPacket },
    [PACKET_REDEEM_CODE]: { isWaiting: isWaitingForRedemption, receive: receiveRedeemPacket },
    [PACKET_PICK_BOOK_ITEMS]: { isWaiting: isWaitingForRedemption, receive: receiveRedeemPacket },
    [PACKET_PICK_GOLDEN_REWARD]: { isWaiting: isWaitingForRedemption, receive: receiveRedeemPacket },
    [PACKET_NAME_REDEMPTION_PUFFLE]: { isWaiting: isWaitingForRedemption, receive: receiveRedemptionPufflePacket },
    [PACKET_SEND_BOOK_ANSWER]: { isWaiting: isWaitingForRedemption, receive: receiveRedeemPacket },
    [PACKET_GET_BOOK_QUESTION]: { isWaiting: isWaitingForRedemption, receive: receiveBookQuestionPacket }
};

export const receivePacketErrorPacket = createPacketErrorReceiver({
    waitingPackets: WAITING_PACKETS,
    parsePacket: parsePacket,
    isErrorOpen: () => getSceneManager().isActive(SCENE_ERROR),
    showMembersOnly: () => showMembersOnly(getSceneManager().getCurrentScene(), "general"),
    displayError: displayError
});
