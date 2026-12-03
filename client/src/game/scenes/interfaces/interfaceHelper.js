import { getAnimation } from "../../../animations/animations";
import { throwSnowballPacket } from "../../../network/packets/penguin/throwSnowballPacket";
import { sendChatPacket } from "../../../network/packets/world/chat";
import { ClientPenguin } from "../../penguin/clientPenguin";

export function sendChatMessage(chatInput) {
    const message = chatInput.node.value;
    if(message.trim() === "") {
        return;
    }

    ClientPenguin.getClient().sendChat(message);
    sendChatPacket(message);
    chatInput.node.value = "";
}

export function toggleSnowballCrosshair(scene) {
    if(scene.crosshair.visible) {
        scene.crosshair.visible = false;
        return;
    }

    showSnowballCrosshair(scene);
}

export function showSnowballCrosshair(scene) {
    const pointer = scene.input.activePointer;
    scene.crosshair.setFrame("crosshair/crosshair");
    scene.crosshairPressed = false;
    moveSnowballCrosshair(scene, pointer.worldX, pointer.worldY);
    scene.crosshair.visible = true;
}

export function moveSnowballCrosshair(scene, x, y) {
    const left = 40;
    const right = 1480;
    const top = 40;
    const bottom = 880;

    const crosshairX = Math.min(Math.max(x, left), right);
    const crosshairY = Math.min(Math.max(y, top), bottom);
    scene.crosshair.setPosition(crosshairX, crosshairY);
}

export function throwSnowballAtCrosshair(scene) {
    if(!scene.crosshairPressed) {
        return;
    }

    scene.crosshairPressed = false;
    scene.crosshair.visible = false;

    const x = Math.round(scene.crosshair.x + (Math.floor(Math.random() * 20) - 10) * 2);
    const y = Math.round(scene.crosshair.y + (Math.floor(Math.random() * 20) - 10) * 2);

    const client = ClientPenguin.getClient();
    const room = client.getPenguinContainer().scene;
    if(room.movementManager != null && room.movementManager.isMoving(client)) {
        return;
    }

    const animationKey = client.snowBallManager.getThrowAnimation(x, y);
    const animation = getAnimation(animationKey);
    client.playAnimation(animationKey, animation[0], animation[1]);
    client.throwSnowball(x, y);
    throwSnowballPacket(x, y);
}