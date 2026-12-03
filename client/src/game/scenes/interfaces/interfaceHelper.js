import { getAnimation } from "../../../animations/animations";
import { throwSnowballPacket } from "../../../network/packets/penguin/throwSnowballPacket";
import { sendChatPacket } from "../../../network/packets/world/chat";
import { ClientPenguin } from "../../penguin/clientPenguin";

// the original crosshair is dragged inside 20-740 x 20-440
const CROSSHAIR_LEFT = 40;
const CROSSHAIR_RIGHT = 1480;
const CROSSHAIR_TOP = 40;
const CROSSHAIR_BOTTOM = 880;

export function sendChatMessage(chatInput) {
    const message = chatInput.node.value;
    if(message.trim() === "") {
        return;
    }

    ClientPenguin.getClient().sendChat(message);
    sendChatPacket(message);
    chatInput.node.value = "";
}

// the snowball button and T turn the crosshair on and off
export function toggleCrosshair(scene) {
    if(scene.crosshair.visible) {
        scene.crosshair.visible = false;
        return;
    }

    showCrosshair(scene);
}

export function showCrosshair(scene) {
    const pointer = scene.input.activePointer;
    scene.crosshair.setFrame("crosshair/crosshair");
    scene.crosshairPressed = false;
    moveCrosshair(scene, pointer.worldX, pointer.worldY);
    scene.crosshair.visible = true;
}

export function moveCrosshair(scene, x, y) {
    const crosshairX = Math.min(Math.max(x, CROSSHAIR_LEFT), CROSSHAIR_RIGHT);
    const crosshairY = Math.min(Math.max(y, CROSSHAIR_TOP), CROSSHAIR_BOTTOM);
    scene.crosshair.setPosition(crosshairX, crosshairY);
}

export function throwAtCrosshair(scene) {
    // the click that opened the crosshair also lets go on it, only throw on a fresh press
    if(!scene.crosshairPressed) {
        return;
    }

    scene.crosshairPressed = false;
    scene.crosshair.visible = false;

    // same little spread the original adds (random(20) - 10)
    const x = Math.round(scene.crosshair.x + (Math.floor(Math.random() * 20) - 10) * 2);
    const y = Math.round(scene.crosshair.y + (Math.floor(Math.random() * 20) - 10) * 2);

    const client = ClientPenguin.getClient();
    const room = client.getPenguinContainer().scene;
    if(room.movementManager != null && room.movementManager.moving) {
        return;
    }

    const animationKey = client.snowBallManager.getThrowAnimation(x, y);
    const animation = getAnimation(animationKey);
    client.playAnimation(animationKey, animation[0], animation[1]);
    client.throwSnowball(x, y);
    throwSnowballPacket(x, y);
}
