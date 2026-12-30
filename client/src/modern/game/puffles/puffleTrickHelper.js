import { ClientPenguin } from "../penguin/clientPenguin";
import { getRoomPlayer } from "./puffleHelper";

const TRICKS = {
    1: { animation: "nuzzle", emoji: "interface_emoji_happy_face0034.png" },
    2: { animation: "speak", emoji: "interface_emoji_happy_face0035.png" },
    3: { animation: "jumpForward", emoji: "interface_emoji_happy_face0036.png" },
    4: { animation: "standOnHead", emoji: "interface_emoji_happy_face0037.png" },
    5: { animation: "roll", emoji: "interface_emoji_happy_face0038.png" },
    6: { animation: "jumpSpin", emoji: "interface_emoji_happy_face0039.png" }
};

export function handlePuffleTrick(packet) {
    const penguin = getRoomPlayer(packet.owner);
    const trick = TRICKS[packet.trick];
    if(penguin == null || trick == null || !penguin.walkingPuffle.isShown()) {
        return;
    }

    penguin.setPose("bottom_right", false, true);
    penguin.showEmoteFrame("interface", trick.emoji);
    setMovementLocked(penguin, true);
    penguin.walkingPuffle.playTrick(trick.animation, () => setMovementLocked(penguin, false));
}

export function getMyPenguin() {
    return getRoomPlayer(ClientPenguin.getClient().getUsername());
}

export function setMovementLocked(penguin, locked) {
    if(penguin.isLocalPlayer()) {
        penguin.movementLocked = locked;
    }
}
