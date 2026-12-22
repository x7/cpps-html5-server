export function notify(text, kind, undo) {
    window.dispatchEvent(new CustomEvent("moderation-notice", { detail: { text: text, kind: kind, undo: undo } }));
}
