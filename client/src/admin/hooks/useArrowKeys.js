import { useEffect } from "react";
import { isBusy } from "./useShortcut.js";

const UP_DOWN = { ArrowDown: 1, ArrowUp: -1 };

export const LEFT_RIGHT = { ArrowRight: 1, ArrowLeft: -1 };

export const ALL_ARROWS = { ...UP_DOWN, ...LEFT_RIGHT };

export function useArrowKeys(ids, picked, onPick, steps = UP_DOWN) {
    useEffect(() => {
        const move = (event) => {
            const step = steps[event.key];
            if(step == null || ids.length === 0 || isBusy(event)) {
                return;
            }

            event.preventDefault();
            const next = Math.min(ids.length - 1, Math.max(0, ids.indexOf(picked) + step));
            onPick(ids[next]);
        };
        document.addEventListener("keydown", move);

        return () => document.removeEventListener("keydown", move);
    });
}
