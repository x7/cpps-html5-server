export function isTypingInText() {
    const focused = document.activeElement;

    return focused != null && (focused.tagName == "INPUT" || focused.tagName == "TEXTAREA");
}
