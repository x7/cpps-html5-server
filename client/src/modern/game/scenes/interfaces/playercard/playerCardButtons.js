import { getIglooRoom } from "../../../../../shared/game/igloo/iglooHelper";
import { sendFindBuddyPacket, sendReportPacket } from "../../../../network/packets/friends/friendPacket";
import { closeHint, showHint } from "../../hintHelper";
import { getMascotBackground } from "../../prompt/buyItemHelper";
import { SCENE_INTERFACE_PLAYER_CARD } from "../../sceneNames";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";
import { clickBuddyButton, clickIgnoreButton, getBuddyButton, getIgnoreHint, isFriend, isFriendOnline } from "../friends/friendsHelper";
import { hasMetMascot, isMascot } from "../../../../../shared/game/penguin/mascots.js";
import { openPostcards, openStampBook } from "./playerCardHelper.js";
import { SCENE_REPORT } from "../../../../../shared/game/scenes/interfaces/report/reportHelper.js";

const CARD_BUTTONS = [
    { name: "buddy", x: 262.1 },
    { name: "profile", x: 322.1, hint: "find_hint" },
    { name: "home", x: 382, hint: "visit_igloo_hint" },
    { name: "mail", x: 442, hint: "postcard_hint" },
    { name: "stamps", x: 502, hint: "stampbook_hint" },
    { name: "ignore", x: 562, hint: "ignore_hint" },
    { name: "report", x: 622, hint: "report_hint" }
];

const MASCOT_BUTTONS = ["buddy", "gift"];
const GIFT_BUTTON = { name: "gift", x: 322.1, hint: "free_item_hint" };

const BUTTON_ACTIONS = {
    gift: (scene) => {
        closeHint(scene);
        getMascotBackground(scene.username);
    },
    stamps: openStampBook,
    mail: openPostcards,
    profile: (scene) => {
        closeHint(scene);
        sendFindBuddyPacket(scene.username);
    },
    ignore: (scene) => {
        closeHint(scene);
        clickIgnoreButton(scene.username);
    },
    home: (scene) => {
        scene.sceneManager.stop(SCENE_INTERFACE_PLAYER_CARD);
        onJoinRoomTrigger(getIglooRoom(scene.username));
    },
    buddy: (scene) => {
        closeHint(scene);
        clickBuddyButton(scene.username);
    },
    report: (scene) => {
        closeHint(scene);
        scene.sceneManager.launch(SCENE_REPORT, { username: scene.username, sendReport: sendReportPacket });
    }
};

export function createOtherCardButtons(scene, container) {
    const mascot = isMascot(scene.username);
    const buttons = mascot && canGetGift(scene.username) ? CARD_BUTTONS.with(1, GIFT_BUTTON) : CARD_BUTTONS;
    scene.cardButtons = {};
    for(const button of buttons) {
        if(mascot && !MASCOT_BUTTONS.includes(button.name)) {
            container.add(scene.add.image(button.x, 707, "playercard-extra", `buttons/${button.name}Disabled`));
            continue;
        }

        scene.cardButtons[button.name] = addCardButton(scene, container, button);
    }

    refreshBuddyButton(scene);
}

// the server bans anyone asking for a gift without this
function canGetGift(mascot) {
    return hasMetMascot(mascot) || isFriend(mascot);
}

function addCardButton(scene, container, button) {
    const image = scene.add.image(button.x, 707, "playercard-extra", `buttons/${button.name}`);
    image.setInteractive({ pixelPerfect: true, useHandCursor: true });
    container.add(image);

    image.on("pointerover", () => {
        image.setFrame(getButtonFrame(scene, button.name, "Over"));
        showHint(scene, getButtonHint(scene, button), container.x + button.x, container.y + 657);
    });

    image.on("pointerout", () => {
        image.setFrame(getButtonFrame(scene, button.name));
        closeHint(scene);
    });

    image.on("pointerdown", () => {
        image.setFrame(getButtonFrame(scene, button.name, "Down"));
    });

    image.on("pointerup", () => {
        image.setFrame(getButtonFrame(scene, button.name));
        BUTTON_ACTIONS[button.name](scene);
    });

    return image;
}

function getButtonFrame(scene, name, state = "") {
    const frame = name === "buddy" ? getBuddyButton(scene.username).frame : name;

    return `buttons/${frame}${state}`;
}

function getButtonHint(scene, { name, hint }) {
    if(name === "ignore") {
        return getIgnoreHint(scene.username);
    }

    return name === "buddy" ? getBuddyButton(scene.username).hint : hint;
}

export function refreshBuddyButton(scene) {
    const { buddy, home, profile, ignore } = scene.cardButtons;
    buddy?.setFrame(getButtonFrame(scene, "buddy"));
    home?.setVisible(isFriend(scene.username));
    setButtonEnabled(profile, "profile", isFriendOnline(scene.username));
    setButtonEnabled(ignore, "ignore", !isMascot(scene.username));
}

function setButtonEnabled(image, name, isEnabled) {
    if(image == null) {
        return;
    }

    image.setFrame(isEnabled ? `buttons/${name}` : `buttons/${name}Disabled`);
    image.input.enabled = isEnabled;
}
