import { useEffect, useRef, useState } from "react";
import { request } from "../api.js";
import { goTo } from "../route.js";
import { useShortcut } from "../hooks/useShortcut.js";
import { useClickOutside } from "../hooks/useClickOutside.js";
import { PenguinHead } from "./Art.jsx";
import { Place } from "./PlayerBits.jsx";
import SearchBox from "./SearchBox.jsx";

const MOVES = { ArrowDown: 1, ArrowUp: -1 };

export default function FindPlayer() {
    const [search, setSearch] = useState("");
    const [found, setFound] = useState(null);
    const [active, setActive] = useState(0);
    const root = useRef(null);
    const close = () => setFound(null);
    useShortcut("/", () => root.current.querySelector("input").focus());
    useClickOutside(root, close);

    useEffect(() => {
        if(search.trim() === "") {
            setFound(null);
            return;
        }

        let stopped = false;
        const timer = setTimeout(async () => {
            const result = await request("GET", "/players?" + new URLSearchParams({ search: search })).catch(() => ({ players: [] }));
            if(!stopped) {
                setFound(result.players.slice(0, 7));
                setActive(0);
            }
        }, 180);

        return () => {
            stopped = true;
            clearTimeout(timer);
        };
    }, [search]);

    const handleKey = (event) => {
        if(event.key === "Escape") {
            close();
            return;
        }

        if(found == null || found.length === 0) {
            return;
        }

        if(event.key === "Enter") {
            goTo("/admin/players/" + found[active].id);
        }

        if(MOVES[event.key] != null) {
            event.preventDefault();
            setActive((active + MOVES[event.key] + found.length) % found.length);
        }
    };

    return (
        <div className="dropdown find" ref={root}>
            <SearchBox label="Find a penguin" value={search} onChange={setSearch} onKeyDown={handleKey} aria-keyshortcuts="/" />
            <kbd>/</kbd>
            {found != null && (
                <div className="menu right">
                    {found.length === 0 && <p>No penguin has that name or ID</p>}
                    {found.map((player, idx) => (
                        <a key={player.id} className={idx === active ? "found active" : "found"} href={"/admin/players/" + player.id}>
                            <PenguinHead penguin={player} size={34} />
                            <span><b>{player.username}</b><Place player={player} /></span>
                        </a>
                    ))}
                </div>
            )}
        </div>
    );
}
