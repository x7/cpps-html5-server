const POINTER_Y = -96;

export function createChatBubble(scene, text, banned = false) {
    const message = scene.add.text(0, 0, text, {
        fontFamily: "cpBurbankSmall",
        fontSize: "24px",
        color: "#000000",
        align: "center",
        wordWrap: { width: 220, useAdvancedWrap: true }
    });
    message.setOrigin(0.5, 0);

    const metrics = message.getTextMetrics();
    message.setLineSpacing(24 - metrics.fontSize);

    const lines = message.getWrappedText().length;
    const height = lines * 24 + 22;
    message.y = POINTER_Y - height + 38 - metrics.ascent;

    const suffix = banned ? "Banned" : "";
    const bubble = createBubble(scene, 256, height, `chat/balloon${suffix}`, `chat/pointer${suffix}`, 116);
    bubble.add(message);

    return bubble;
}

export function createEmoteBubble(scene, emote) {
    const bubble = createBubble(scene, 128, 68, "chat/balloon", "chat/pointerEmote", 56);

    const icon = scene.add.image(-33, POINTER_Y - 58, "chat", `chat/emote${emote}`);
    icon.setOrigin(0, 0);
    bubble.add(icon);

    return bubble;
}

function createBubble(scene, width, height, balloonFrame, pointerFrame, pointerRight) {
    const box = scene.add.nineslice(0, POINTER_Y, "chat", balloonFrame, width, height, 33, 48, 18, 2);
    box.setOrigin(0.5, 1);

    const pointer = scene.add.nineslice(0, POINTER_Y, "chat", pointerFrame, width, 0, 21, pointerRight);
    pointer.setOrigin(0.5, 0);

    return scene.add.container(0, 0, [box, pointer]);
}
