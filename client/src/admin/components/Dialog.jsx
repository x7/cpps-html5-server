import { useEffect, useRef } from "react";
import Icon from "./Icon.jsx";

const FIRST_FIELD = "input:not([type=checkbox]), .picks button, footer .button:last-child";

export default function Dialog({ title, onClose, onSubmit, wide, children }) {
    const dialog = useRef(null);

    useEffect(() => {
        const opener = document.activeElement;
        dialog.current.showModal();
        dialog.current.querySelector(FIRST_FIELD)?.focus();

        return () => opener?.focus();
    }, []);

    const cancel = (event) => {
        event.preventDefault();
        onClose();
    };

    const submit = (event) => {
        event.preventDefault();
        onSubmit?.();
    };

    return (
        <dialog ref={dialog} className={wide ? "dialog wide" : "dialog"} aria-label={title} onCancel={cancel} onMouseDown={(event) => event.target === dialog.current && onClose()}>
            <form onSubmit={submit}>
                <header>
                    <h2>{title}</h2>
                    <button type="button" className="icon-button" aria-label="Close" onClick={onClose}><Icon name="x" /></button>
                </header>
                {children}
            </form>
        </dialog>
    );
}

export function DialogButtons({ label, tone = "primary", disabled, onClose }) {
    return (
        <footer>
            <button type="button" className="button" onClick={onClose}>Cancel</button>
            <button className={"button " + tone} disabled={disabled}>{label}</button>
        </footer>
    );
}

export function AskDialog({ title, label, tone, onClose, onSave, children }) {
    return (
        <Dialog title={title} onClose={onClose} onSubmit={onSave}>
            <p>{children}</p>
            <DialogButtons label={label} tone={tone} onClose={onClose} />
        </Dialog>
    );
}
