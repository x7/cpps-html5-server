import { useEffect, useRef, useState } from "react";
import { useClickOutside } from "../hooks/useClickOutside.js";
import Icon from "./Icon.jsx";

export default function Dropdown({ label, options, value, onChange }) {
    const [open, setOpen] = useState(false);
    const root = useRef(null);
    const list = useRef(null);
    const picked = options.find((option) => option.key === value) ?? options[0];
    useClickOutside(root, () => setOpen(false));

    useEffect(() => {
        if(open) {
            (list.current.querySelector("[aria-selected=true]") ?? list.current.firstChild).focus();
        }
    }, [open]);

    const close = () => {
        setOpen(false);
        root.current.querySelector("button").focus();
    };

    const pick = (key) => {
        onChange(key);
        close();
    };

    const handleKey = (event) => {
        if(event.key === "Escape" || event.key === "Tab") {
            event.preventDefault();
            close();
            return;
        }

        const next = findNext(event.key, document.activeElement);
        if(next != null) {
            event.preventDefault();
            next.focus();
        }
    };

    return (
        <div className="dropdown" ref={root}>
            <button type="button" className={value === options[0].key ? "select" : "select used"} aria-label={`${label}: ${picked.label}`} aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)}>
                {picked.label}<Icon name="caret-down" size={11} />
            </button>
            {open && (
                <ul className="menu" role="listbox" aria-label={label} ref={list} onKeyDown={handleKey}>
                    {options.map((option) => (
                        <li key={option.key} role="option" tabIndex={-1} aria-selected={option.key === picked.key} onClick={() => pick(option.key)} onKeyDown={(event) => event.key === "Enter" && pick(option.key)}>
                            {option.label}{option.key === picked.key && <Icon name="check" size={13} />}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

function findNext(key, current) {
    if(key === "ArrowDown") {
        return current.nextSibling;
    }

    if(key === "ArrowUp") {
        return current.previousSibling;
    }

    if(key.length !== 1) {
        return null;
    }

    const items = [...current.parentElement.children];
    const start = items.indexOf(current) + 1;

    return [...items.slice(start), ...items.slice(0, start)].find((item) => item.textContent.toLowerCase().startsWith(key.toLowerCase()));
}
