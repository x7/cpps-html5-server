import { useEffect, useRef, useState } from "react";
import { isBusy } from "../hooks/useShortcut.js";
import { UNDO_TIME } from "../later.js";
import Icon from "./Icon.jsx";

let lastId = 0;

export default function Notices() {
    const [notices, setNotices] = useState([]);
    const area = useRef(null);
    const remove = (id) => setNotices((current) => current.filter((notice) => notice.id !== id));

    const undo = (notice) => {
        notice.undo();
        remove(notice.id);
    };

    useEffect(() => {
        const undoLast = (event) => {
            const last = notices.findLast((notice) => notice.undo != null);
            if((event.ctrlKey || event.metaKey) && event.key === "z" && last != null && !isBusy(event)) {
                event.preventDefault();
                undo(last);
            }
        };
        document.addEventListener("keydown", undoLast);

        return () => document.removeEventListener("keydown", undoLast);
    });

    useEffect(() => {
        const add = (event) => {
            lastId++;
            const id = lastId;
            setNotices((current) => [...current.filter((notice) => notice.text !== event.detail.text || notice.undo != null).slice(-2), { ...event.detail, id: id }]);
            setTimeout(() => remove(id), UNDO_TIME);
        };
        window.addEventListener("moderation-notice", add);

        return () => window.removeEventListener("moderation-notice", add);
    }, []);

    useEffect(() => {
        area.current.hidePopover();
        if(notices.length > 0) {
            area.current.showPopover();
        }
    }, [notices]);

    return (
        <div className="notices" role="status" popover="manual" ref={area}>
            {notices.map((notice) => (
                <p key={notice.id} className={"notice " + notice.kind}>
                    <Icon name={notice.kind === "bad" ? "warning-circle" : "check-circle"} size={18} />
                    <span>{notice.text}</span>
                    {notice.undo != null && <button className="text-button" onClick={() => undo(notice)}>Undo</button>}
                    <button className="icon-button" aria-label="Dismiss" onClick={() => remove(notice.id)}><Icon name="x" size={13} /></button>
                </p>
            ))}
        </div>
    );
}
