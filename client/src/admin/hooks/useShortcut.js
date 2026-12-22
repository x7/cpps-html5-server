import { useEffect } from "react";

export function isBusy(event) {
    return event.target.closest("input, textarea, [role=listbox]") != null || document.querySelector("dialog[open]") != null;
}

export function useShortcut(key, run, enabled = true) {
    useEffect(() => {
        const press = (event) => {
            const isPlain = !event.ctrlKey && !event.metaKey && !event.altKey;
            if(enabled && isPlain && event.key.toLowerCase() === key.toLowerCase() && !isBusy(event)) {
                event.preventDefault();
                run();
            }
        };
        document.addEventListener("keydown", press);

        return () => document.removeEventListener("keydown", press);
    });
}
