import packetRegistry from "./packetRegistry.js";
import * as packets from '../topics.js';
import { OLD_USER } from "../network.js";

// Packets below this
import { receiveJoinServerPacket } from "./world/joinServerPacket.js";
import { receiveJoinRoomPacket } from "./world/joinRoomPacket.js";
import { receiveLeaveRoomPacket } from "./world/leaveRoomPacket.js";
import { receiveMovementPacket } from "./penguin/movementPacket.js";
import { receiveAddPlayerPacket } from "./world/addPlayerPacket.js";
import { receiveBannedMessagePacket, receiveChatPacket } from "./world/chatPacket.js";
import { receiveModerationPacket } from "./world/moderationPacket.js";
import { receiveServerShutdownPacket, receiveTimeOutPacket } from "./world/serverShutdownPacket.js";
import { receivePacketErrorPacket } from "./world/packetErrorPacket.js";
import { receiveNewspaperPacket } from "./penguin/newspaperPacket.js";
import { receiveBuyIglooItemPacket, receiveFurnitureListPacket, receiveIglooListPacket, receiveIglooUpdatePacket } from "./world/iglooPacket.js";
import { receivePlayAnimationPacket } from "./penguin/playAnimationPacket.js";
import { receiveThrowSnowballPacket } from "./penguin/throwSnowballPacket.js";
import { receiveDisconnectPacket } from "./world/disconnectPacket.js";
import { receiveUpdateClothingPacket } from "./penguin/updateClothingPacket.js";
import { receiveInventoryPacket } from "./penguin/inventoryPacket.js";
import { receiveGemsPacket } from "./penguin/gemsPacket.js";
import { receiveBuyItemPacket } from "./penguin/buyItemPacket.js";
import { receivePlayerPacket } from "./penguin/playerPacket.js";
import { receiveRecentStampsPacket, receiveStampbookCoverPacket, receiveStampEarnedPacket, receiveStampsPacket } from "./penguin/stampPacket.js";
import { receiveMailPacket, receiveNewMailPacket, receiveSendMailPacket } from "./penguin/mailPacket.js";
import { receiveAdoptPufflePacket, receiveBuyPuffleCareItemPacket, receivePuffleMovePacket, receivePuffleUpdatePacket } from "./penguin/pufflePacket.js";
import { receiveGetWaddlesPacket, receiveJoinWaddlePacket, receiveCardFirePacket, receiveCardWaterPacket, receiveCardJitsuPacket, receiveCardMatchPacket, receiveGetNinjaPacket, receiveSledMovePacket, receiveSledStartPacket, receiveStartWaddlePacket, receiveUpdateWaddlePacket } from "./world/waddlePacket.js";
import { receiveUpdateTablePacket, TABLE_QUEUES } from "./world/tablePacket.js";
import { receiveDanceContestPacket } from "./world/danceContestPacket.js";
import { receivePuckPacket } from "./world/puckPacket.js";
import { receiveDigCoinsPacket } from "./world/digCoinsPacket.js";
import { receiveBuyEpfItemPacket, receiveDrillsRolledPacket, receiveFieldOpPacket } from "./world/epfPacket.js";
import { GAME_QUEUES } from "./world/gamePacket.js";
import { MUSIC_QUEUES } from "./world/musicPacket.js";
import { receiveFindBuddyPacket, receiveModeratorPlayerPacket, receiveIgnoreUpdatePacket, receiveFriendAddPacket, receiveFriendErrorPacket, receiveFriendOnlinePacket, receiveFriendRemovePacket, receiveFriendRequestPacket, receiveFriendsPacket } from "./friends/friendPacket.js";

const TOPIC_PACKETS = [
    [packets.CLIENT_LEAVE_ROOM, receiveLeaveRoomPacket],
    [packets.CLIENT_MOVE_TOPIC, receiveMovementPacket],
    [packets.CLIENT_ADD_PLAYER, receiveAddPlayerPacket],
    [packets.CLIENT_CHAT, receiveChatPacket],
    [packets.CLIENT_PLAY_ANIMATION, receivePlayAnimationPacket],
    [packets.CLIENT_THROW_SNOWBALL, receiveThrowSnowballPacket],
    [packets.CLIENT_DISCONNECT, receiveDisconnectPacket],
    [packets.CLIENT_UPDATE_CLOTHING, receiveUpdateClothingPacket],
    [packets.CLIENT_UPDATE_WADDLE, receiveUpdateWaddlePacket],
    [packets.CLIENT_UPDATE_TABLE, receiveUpdateTablePacket],
    [packets.CLIENT_PUCK_MOVE, receivePuckPacket]
];

const CONNECTION_PACKETS = {
    "moderation": receiveModerationPacket,
    "server_shutdown": receiveServerShutdownPacket,
    "time_out": receiveTimeOutPacket,
    "packet_error": receivePacketErrorPacket
};

const USER_PACKETS = {
    "join_server": receiveJoinServerPacket,
    "join_room": receiveJoinRoomPacket,
    "inventory": receiveInventoryPacket,
    "buy_item": receiveBuyItemPacket,
    "player": receivePlayerPacket,
    "stamp_earned": receiveStampEarnedPacket,
    "stamps": receiveStampsPacket,
    "recent_stamps": receiveRecentStampsPacket,
    "stampbook_cover": receiveStampbookCoverPacket,
    "mail": receiveMailPacket,
    "receive_mail": receiveNewMailPacket,
    "send_mail": receiveSendMailPacket,
    "friends": receiveFriendsPacket,
    "friend_request": receiveFriendRequestPacket,
    "friend_add": receiveFriendAddPacket,
    "friend_remove": receiveFriendRemovePacket,
    "friend_online": receiveFriendOnlinePacket,
    "friend_error": receiveFriendErrorPacket,
    "find_buddy": receiveFindBuddyPacket,
    "moderator_player": receiveModeratorPlayerPacket,
    "ignore_update": receiveIgnoreUpdatePacket,
    "banned_message": receiveBannedMessagePacket,
    "igloo_list": receiveIglooListPacket,
    "buy_igloo_item": receiveBuyIglooItemPacket,
    "furniture_list": receiveFurnitureListPacket,
    "igloo_update": receiveIglooUpdatePacket,
    "adopt_puffle": receiveAdoptPufflePacket,
    "puffle_update": receivePuffleUpdatePacket,
    "buy_puffle_care_item": receiveBuyPuffleCareItemPacket,
    "puffle_move": receivePuffleMovePacket,
    "newspaper": receiveNewspaperPacket,
    "get_waddles": receiveGetWaddlesPacket,
    "join_waddle": receiveJoinWaddlePacket,
    "start_waddle": receiveStartWaddlePacket,
    "sled_move": receiveSledMovePacket,
    "sled_start": receiveSledStartPacket,
    "card_jitsu": receiveCardJitsuPacket,
    "card_fire": receiveCardFirePacket,
    "card_water": receiveCardWaterPacket,
    "card_match": receiveCardMatchPacket,
    "get_ninja": receiveGetNinjaPacket,
    "gems": receiveGemsPacket,
    "get_puck": receivePuckPacket,
    "dance_contest": receiveDanceContestPacket,
    "dig_coins": receiveDigCoinsPacket,
    "drills_rolled": receiveDrillsRolledPacket,
    "buy_epf_item": receiveBuyEpfItemPacket,
    "field_op": receiveFieldOpPacket,
    ...TABLE_QUEUES,
    ...GAME_QUEUES,
    ...MUSIC_QUEUES
};

export function registerPackets() {
    for(const [packetName, callback] of TOPIC_PACKETS) {
        packetRegistry.addPacket(packetName, callback);
    }
}

export function subscribePackets(manager, username, serverId) {
    manager.joinServer(serverId);
    for(const [packetName] of TOPIC_PACKETS) {
        manager.subscribeToServer(packetName);
    }

    subscribeQueues(manager, username, USER_PACKETS);
}

export function subscribeConnectionPackets(manager, username) {
    subscribeQueues(manager, username, CONNECTION_PACKETS);
}

function subscribeQueues(manager, username, queues) {
    for(const [queue, callback] of Object.entries(queues)) {
        manager.subscribeUserQueue(OLD_USER + username, queue, callback);
    }
}
