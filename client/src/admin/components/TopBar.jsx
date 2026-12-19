import { useEffect, useRef, useState } from "react";
import { request } from "../api.js";
import Icon from "./Icon.jsx";

const WORLDS = [
    { key: "modern", label: "Modern" },
    { key: "old", label: "Old" }
];

function useWaitingCount(path, world) {
    const [waiting, setWaiting] = useState(0);

    useEffect(() => {
        const load = () => request("GET", path).then((result) => setWaiting(result.total)).catch(() => null);
        load();
        const timer = setInterval(load, 15000);

        return () => clearInterval(timer);
    }, [path, world]);

    return waiting;
}

export default function TopBar({ pages, current, moderator, world, onWorld, onSignOut }) {
    const waiting = {
        usernames: useWaitingCount("/usernames", world),
        reports: useWaitingCount("/reports/count", world)
    };

    return (
        <header className="topbar">
            <a className="brand" href="/admin/players">
                <Icon name="badge" size={72} />
                <span>Moderator HQ<small>Fruity Penguin</small></span>
            </a>

            <nav className="dock">
                {pages.map((page) => (
                    <a key={page.key} className={page.key === current ? "dock-link on" : "dock-link"} href={"/admin/" + page.key}>
                        <Icon name={page.icon} size={34} />
                        <span>{page.label}</span>
                        {waiting[page.key] > 0 && <b className="waiting">{waiting[page.key]}</b>}
                    </a>
                ))}
            </nav>

            <AccountMenu moderator={moderator} world={world} onWorld={onWorld} onSignOut={onSignOut} />
        </header>
    );
}

function AccountMenu({ moderator, world, onWorld, onSignOut }) {
    const [open, setOpen] = useState(false);
    const account = useRef(null);

    useEffect(() => {
        const closeOutside = (event) => {
            if(!account.current.contains(event.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("click", closeOutside);

        return () => document.removeEventListener("click", closeOutside);
    }, []);

    return (
        <div className="account" ref={account}>
            <button className="account-button" aria-expanded={open} onClick={() => setOpen(!open)}>
                <Icon name="online" size={32} />
                <span>{moderator.username}<small>{world === "old" ? "Old game" : "Modern game"}</small></span>
            </button>

            {open && (
                <div className="account-menu" onClick={() => setOpen(false)}>
                    <p className="muted capital">{moderator.role}</p>
                    <div className="worlds">
                        {WORLDS.map((entry) => (
                            <button key={entry.key} className={entry.key === world ? "on" : ""} onClick={() => onWorld(entry.key)}>{entry.label}</button>
                        ))}
                    </div>
                    <a href="/admin/account">Change password</a>
                    <button onClick={onSignOut}>Sign out</button>
                </div>
            )}
        </div>
    );
}
