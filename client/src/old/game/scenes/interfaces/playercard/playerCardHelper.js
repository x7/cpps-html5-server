import { SCENE_INTERFACE_PLAYER_CARD, SCENE_INTERFACE_POSTCARDS, SCENE_INTERFACE_STAMP_BOOK } from '../../sceneNames.js';
import { showScene } from '../../sceneHelper.js';
import { getRelationship } from '../buddy/buddyHelper.js';
import { getRoom } from '../../../../network/packets/packetUtil.js';
import { sendGetPlayerPacket } from '../../../../network/packets/penguin/playerPacket.js';
import { sendGetGemsPacket } from '../../../../network/packets/penguin/gemsPacket.js';
import { sendGetInventoryPacket } from '../../../../network/packets/penguin/inventoryPacket.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { isMascot } from '../../../../../shared/game/penguin/mascots.js';
import { describePlayer, getCardPlayer, getOpenPlayerCard, isLocalCard } from './cardPlayer.js';
import { drawInventory } from './inventoryHelper.js';
import { drawPaperDoll } from './paperDoll.js';
import { closeSortMenu, setInputShown, showLastSort } from './sortMenu.js';
import { onJoinIglooTrigger } from '../../world/triggers/joinRoomTrigger.js';

const NO_BUTTONS = { buddy: "Off", profile: "Off", home: "Off", mail: "Off", stampbook: "Off", ignore: "Off", report: "Off" };
const STRANGER = { buddy: "Add", profile: "Off", home: "Off", mail: "On", stampbook: "On", ignore: "Add", report: "On" };

const CARD_BUTTONS = {
    None: STRANGER,
    Online: { ...STRANGER, buddy: "Remove", profile: "On", home: "On" },
    Offline: { ...STRANGER, buddy: "Remove", home: "On" },
    Ignore: { ...NO_BUTTONS, ignore: "Remove" },
    Mascot: { ...NO_BUTTONS, buddy: "Gift" }
};

let inventoryOpen = false;

export function showPlayerCard(player = null) {
    const card = getOpenPlayerCard();
    const username = player?.username ?? ClientPenguin.getClient().getUsername();
    if(card != null && getCardPlayer(card).username === username) {
        return;
    }

    showScene(SCENE_INTERFACE_PLAYER_CARD, { player });
}

export function openPlayerCard(username) {
    if(getRelationship(username) === "Player") {
        showPlayerCard();
        return;
    }

    const player = getRoom()?.players.get(username);
    if(!player) {
        sendGetPlayerPacket(username);
        return;
    }

    showPlayerCard(describePlayer(player));
}

export function openStampBook(scene) {
    const player = getCardPlayer(scene);
    const editable = isLocalCard(scene) && player.member;

    showScene(SCENE_INTERFACE_STAMP_BOOK, { username: player.username, editable: editable });
}

export function openPostcards(scene) {
    const player = getCardPlayer(scene);

    scene.sceneManager.stop(SCENE_INTERFACE_PLAYER_CARD);
    showScene(SCENE_INTERFACE_POSTCARDS, { recipient: player.username });
}

export function visitIgloo(scene) {
    const player = getCardPlayer(scene);

    scene.sceneManager.stop(SCENE_INTERFACE_PLAYER_CARD);
    onJoinIglooTrigger(player.username);
}

export function showMemberIcon(icons, member) {
    icons.member.setVisible(member);
    icons.free.setVisible(!member);
}

function showBadgeChevron(chevron, level) {
    const visible = level >= 2 && level <= 5;
    chevron.setVisible(visible);
    if(!visible) {
        chevron.stop();
        return;
    }

    chevron.play(`playercard_badgeChevron${level}_play`, true);
}

export function showCardMode(scene) {
    const local = isLocalCard(scene);
    setPartsShown(scene.localParts, local);
    setPartsShown(scene.otherParts, !local);
    drawPaperDoll(scene);
    sendGetGemsPacket(getCardPlayer(scene).username);
    drawCardActions(scene);
    showMemberIcon(scene.badge, getCardPlayer(scene).member);
    showBadgeChevron(scene.badgeChevron, getCardPlayer(scene).membershipBadge);

    if(!local) {
        setPartsShown([...scene.closedParts, ...scene.openParts], false);
        closeSortMenu(scene);
        return;
    }

    showLastSort(scene);
    showInventory(scene, inventoryOpen);
    sendGetInventoryPacket();
}

export function drawCardActions(scene) {
    const buttons = isLocalCard(scene) ? {} : getCardButtons(scene.cardPlayer.username);
    for(const [name, images] of Object.entries(scene.cardActions)) {
        for(const [state, image] of Object.entries(images)) {
            setPartsShown([image], buttons?.[name] === state);
        }
    }
}

function getCardButtons(username) {
    if(isMascot(username)) {
        return CARD_BUTTONS.Mascot;
    }

    return CARD_BUTTONS[getRelationship(username)];
}

export function showInventory(scene, open) {
    inventoryOpen = open;
    setPartsShown(scene.closedParts, !open);
    setPartsShown(scene.openParts, open);
    closeSortMenu(scene);
    drawInventory(scene);
}

function setPartsShown(parts, shown) {
    for(const part of parts) {
        part.visible = shown;
        if(part.input) {
            part.input.enabled = shown;
        }

        if(part.list) {
            setInputShown(part, shown);
        }
    }
}
