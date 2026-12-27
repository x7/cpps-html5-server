import { useEffect, useRef, useState } from "react";
import { request, send, WORLDS } from "../api.js";
import { useSending } from "../hooks/useSending.js";
import { countSending } from "../later.js";
import { useClickOutside } from "../hooks/useClickOutside.js";
import { useReload } from "../hooks/useReload.js";
import { getTheme, saveTheme } from "../theme.js";
import Dialog, { DialogButtons } from "./Dialog.jsx";
import FindPlayer from "./FindPlayer.jsx";
import Icon from "./Icon.jsx";
import Tabs from "./Tabs.jsx";

const ICONS = import.meta.glob("../art/ui/*.webp", { eager: true, import: "default" });

const THEMES = [
    { key: "light dark", label: "Auto" },
    { key: "light", label: "Day" },
    { key: "dark", label: "Night" }
];

const NOTHING = { reports: 0, usernames: 0, newspaper: 0 };

async function countWaiting(world) {
    const [reports, usernames, submissions] = await Promise.all([
        request("GET", "/reports/count", null, world),
        request("GET", "/usernames/count", null, world),
        request("GET", "/submissions/count", null, world)
    ]);

    return { reports: reports.total, usernames: usernames.total, newspaper: submissions.total };
}

function useWaiting() {
    const [waiting, setWaiting] = useState({ modern: NOTHING, old: NOTHING });
    const seen = useRef(null);

    const load = async () => {
        const [modern, old] = await Promise.all([countWaiting("modern"), countWaiting("old")]);

        return () => {
            const counts = JSON.stringify([modern, old]);
            const hasChanged = seen.current != null && seen.current !== counts;
            seen.current = counts;
            setWaiting({ modern: modern, old: old });
            if(hasChanged) {
                window.dispatchEvent(new Event("moderation-changed"));
            }
        };
    };
    useReload(load, "waiting", 3, true, true);

    return waiting;
}

function getLeft(waiting, world) {
    return {
        reports: Math.max(0, waiting.reports - countSending(world, "/reports/")),
        usernames: Math.max(0, waiting.usernames - countSending(world, "/usernames/")),
        newspaper: Math.max(0, waiting.newspaper - countSending(world, "/submissions/"))
    };
}

export default function Header({ pages, current, moderator, world, onWorld, onSignOut }) {
    const nav = useRef(null);
    const waiting = useWaiting();
    useSending();
    const left = getLeft(waiting[world], world);
    const total = left.reports + left.usernames + left.newspaper;
    const title = pages.find((page) => page.key === current).label + " · Moderation";

    useEffect(() => {
        document.title = total > 0 ? `(${total}) ${title}` : title;
    }, [total, title]);

    useEffect(() => {
        nav.current.querySelector("[aria-current]").scrollIntoView({ block: "nearest", inline: "center" });
    }, [current, total]);

    return (
        <header className="top-bar">
            <nav className="nav" ref={nav} aria-label="Pages">
                {pages.map((page) => (
                    <a key={page.key} href={"/admin/" + page.key} aria-current={page.key === current ? "page" : undefined}>
                        <img src={ICONS[`../art/ui/${page.key}.webp`]} alt="" />
                        <span>{page.label}</span>
                        {left[page.key] > 0 && <span className="waiting">{left[page.key]}</span>}
                    </a>
                ))}
            </nav>

            <div className="top-tools">
                <WorldSwitch world={world} waiting={waiting} onWorld={onWorld} />
                <FindPlayer />
                <AccountMenu moderator={moderator} onSignOut={onSignOut} />
            </div>
        </header>
    );
}

function WorldSwitch({ world, waiting, onWorld }) {
    return (
        <div className="worlds" role="group" aria-label="Game">
            {WORLDS.map((entry) => {
                const { reports, usernames, newspaper } = waiting[entry.key];
                const total = reports + usernames + newspaper;
                const needsLook = entry.key !== world && total > 0;

                return (
                    <button key={entry.key} aria-pressed={entry.key === world} title={needsLook ? `${reports} open reports, ${usernames} names waiting, ${newspaper} for the newspaper` : null} onClick={() => onWorld(entry.key)}>
                        {entry.label}{needsLook && <i>{total}</i>}
                    </button>
                );
            })}
        </div>
    );
}

function AccountMenu({ moderator, onSignOut }) {
    const [open, setOpen] = useState(false);
    const [changing, setChanging] = useState(false);
    const [theme, setTheme] = useState(getTheme);
    const root = useRef(null);
    useClickOutside(root, () => setOpen(false));

    const changeTheme = (value) => {
        saveTheme(value);
        setTheme(value);
    };

    const change = () => {
        setOpen(false);
        setChanging(true);
    };

    return (
        <div className="dropdown account" ref={root} onKeyDown={(event) => event.key === "Escape" && setOpen(false)}>
            <button className="account-button" aria-expanded={open} onClick={() => setOpen(!open)}>{moderator.username}<Icon name="caret-down" size={11} /></button>
            {open && (
                <div className="menu right">
                    <p>Signed in as {moderator.role === "admin" ? "an admin" : "a moderator"}</p>
                    <Tabs label="Theme" options={THEMES} value={theme} onChange={changeTheme} />
                    <button onClick={change}>Change password<Icon name="key" size={15} /></button>
                    <button onClick={onSignOut}>Sign out<Icon name="sign-out" size={15} /></button>
                </div>
            )}
            {changing && <PasswordDialog onClose={() => setChanging(false)} />}
        </div>
    );
}

function PasswordDialog({ onClose }) {
    const [password, setPassword] = useState("");
    const [repeat, setRepeat] = useState("");
    const isDifferent = repeat !== "" && password !== repeat;

    const save = async () => {
        if(await send("/password", { password: password }, "Password changed")) {
            onClose();
        }
    };

    return (
        <Dialog title="Change password" onClose={onClose} onSubmit={save}>
            <label className="field">New password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" minLength={10} maxLength={128} required /><small>At least 10 characters</small></label>
            <label className="field">Type it again<input type="password" value={repeat} onChange={(event) => setRepeat(event.target.value)} autoComplete="new-password" required />{isDifferent && <small className="bad">The passwords don't match</small>}</label>
            <DialogButtons label="Save password" disabled={password === "" || password !== repeat} onClose={onClose} />
        </Dialog>
    );
}
