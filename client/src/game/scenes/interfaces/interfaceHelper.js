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
