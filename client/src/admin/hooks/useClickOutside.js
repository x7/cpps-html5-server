import { useEffect } from "react";

export function useClickOutside(element, onOutside) {
    useEffect(() => {
        const check = (event) => {
            if(!element.current?.contains(event.target)) {
                onOutside();
            }
        };
        document.addEventListener("pointerdown", check);

        return () => document.removeEventListener("pointerdown", check);
    });
}
