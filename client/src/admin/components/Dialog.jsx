import { useEffect } from "react";

export default function Dialog({ title, warning, onClose, children }) {
    useEffect(() => {
        const closeOnEscape = (event) => event.key === "Escape" && onClose();
        document.addEventListener("keydown", closeOnEscape);

        return () => document.removeEventListener("keydown", closeOnEscape);
    }, [onClose]);

    return (
        <div className="veil" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
            <div className={warning ? "dialog orange" : "dialog"} role="dialog" aria-modal="true" aria-label={title}>
                <h2>{title}</h2>
                {children}
            </div>
        </div>
    );
}
