export function lockChatInput(chatInput) {
    chatInput.node.disabled = true;
    chatInput.node.placeholder = "Safe chat only";
}
