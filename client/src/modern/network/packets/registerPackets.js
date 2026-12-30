import packetRegistry from "./packetRegistry.js";
import * as packets from '../topics.js'

// Packets below this
import { receiveLeaveRoomPacket } from "./world/leaveRoomPacket.js";
import { receiveMovementPacket } from "./penguin/movementPacket.js";
import { receiveAddPlayerPacket } from "./world/addPlayerPacket.js";
import { receiveChatPacket } from "./world/chatPacket.js";
import { receivePlayAnimationPacket } from "./penguin/playAnimationPacket.js";
import { receiveStopAnimationPacket } from "./penguin/stopAnimationPacket.js";
import { receiveThrowSnowballPacket } from "./penguin/throwSnowballPacket.js";
import { receiveDisconnectPacket } from "./world/disconnectPacket.js";
import { receiveUpdateClothingPacket } from "./penguin/updateClothingPacket.js";
import { receiveGemsPacket } from "./penguin/gemsPacket.js";
import { receiveUpdateWaddlePacket, WADDLE_QUEUES } from "./world/waddlePacket.js";
import { receiveUpdateTablePacket, TABLE_QUEUES } from "./world/tablePacket.js";
import { receiveDanceContestPacket } from "./world/danceContestPacket.js";
import { receivePuckPacket } from "./world/puckPacket.js";
import { receiveDigCoinsPacket } from "./world/digCoinsPacket.js";
import { receiveJoinRoomPacket } from "./world/joinRoomPacket.js";
import { receiveJoinServerPacket } from "./world/joinServerPacket.js";
import { receiveBannedMessagePacket } from "./world/bannedMessagePacket.js";
import { receiveModerationPacket } from "./world/moderationPacket.js";
import { receiveServerShutdownPacket, receiveTimeOutPacket } from "./world/serverShutdownPacket.js";
import { receivePacketErrorPacket } from "./world/packetErrorPacket.js";
import { receiveWarningPacket } from "./world/warningPacket.js";
import { receiveInventoryPacket } from "./penguin/inventoryPacket.js";
import { receiveBuyItemPacket } from "./penguin/buyItemPacket.js";
import { receiveBuyCardsPacket } from "./penguin/buyCardsPacket.js";
import { receiveNewspaperPacket } from "./penguin/newspaperPacket.js";
import { receiveRecentStampsPacket, receiveStampbookCoverPacket, receiveStampEarnedPacket, receiveStampsPacket } from "./penguin/stampPacket.js";
import { receiveMailPacket, receiveNewMailPacket, receiveSendMailPacket } from "./penguin/mailPacket.js";
import { receiveFindBuddyPacket, receiveFindPlayerPacket, receiveFriendAddPacket, receiveFriendErrorPacket, receiveFriendOnlinePacket, receiveFriendRemovePacket, receiveFriendRequestPacket, receiveFriendsPacket, receiveIgnoreUpdatePacket, receiveModeratorPlayerPacket } from "./friends/friendPacket.js";
import { IGLOO_QUEUES } from "./world/iglooPacket.js";
import { PUFFLE_QUEUES } from "./puffle/pufflePacket.js";
import { RAINBOW_PUFFLE_QUEST_QUEUES } from "./quests/rainbowPuffleQuestPacket.js";
import { GOLD_PUFFLE_QUEST_QUEUES } from "./quests/goldPuffleQuestPacket.js";
import { INTRO_QUESTS_QUEUES } from "./quests/introQuestsPacket.js";
import { SAFETY_QUIZ_QUEUES } from "./quests/safetyQuizPacket.js";
import { GAME_QUEUES } from "./world/gamePacket.js";
import { MUSIC_QUEUES } from "./world/musicPacket.js";
import { receiveBuyEpfItemPacket, receiveDrillsRolledPacket } from "./world/drillsPacket.js";

const TOPIC_PACKETS = [
    [packets.CLIENT_CHAT, receiveChatPacket],
    [packets.CLIENT_ADD_PLAYER, receiveAddPlayerPacket],
    [packets.CLIENT_PLAY_ANIMATION, receivePlayAnimationPacket],
    [packets.CLIENT_STOP_ANIMATION, receiveStopAnimationPacket],
    [packets.CLIENT_THROW_SNOWBALL, receiveThrowSnowballPacket],
    [packets.CLIENT_DISCONNECT, receiveDisconnectPacket],
    [packets.CLIENT_LEAVE_ROOM, receiveLeaveRoomPacket],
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
    "join_room": receiveJoinRoomPacket,
    "join_server": receiveJoinServerPacket,
    "banned_message": receiveBannedMessagePacket,
    "warning": receiveWarningPacket,
    "inventory": receiveInventoryPacket,
    "buy_item": receiveBuyItemPacket,
    "buy_cards": receiveBuyCardsPacket,
    "newspaper": receiveNewspaperPacket,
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
    "find_player": receiveFindPlayerPacket,
    "find_buddy": receiveFindBuddyPacket,
    "moderator_player": receiveModeratorPlayerPacket,
    "ignore_update": receiveIgnoreUpdatePacket,
    ...IGLOO_QUEUES,
    ...PUFFLE_QUEUES,
    ...RAINBOW_PUFFLE_QUEST_QUEUES,
    ...GOLD_PUFFLE_QUEST_QUEUES,
    ...INTRO_QUESTS_QUEUES,
    ...SAFETY_QUIZ_QUEUES,
    ...WADDLE_QUEUES,
    "gems": receiveGemsPacket,
    "get_puck": receivePuckPacket,
    "dance_contest": receiveDanceContestPacket,
    "dig_coins": receiveDigCoinsPacket,
    "drills_rolled": receiveDrillsRolledPacket,
    "buy_epf_item": receiveBuyEpfItemPacket,
    ...TABLE_QUEUES,
    ...GAME_QUEUES,
    ...MUSIC_QUEUES
};

export function registerPackets() {
    for(const [packetName, callback] of TOPIC_PACKETS) {
        packetRegistry.addPacket(packetName, callback);
    }

    packetRegistry.addPacket(packets.CLIENT_MOVE_TOPIC, receiveMovementPacket);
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
        manager.subscribeUserQueue(username, queue, callback);
    }
}
