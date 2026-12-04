import { useEffect, useState } from "react";
import { request } from "../api.js";
import PageHead from "../components/PageHead.jsx";
import PlayerStatus from "../components/PlayerStatus.jsx";
import { Penguin } from "../components/Art.jsx";
import Overview from "../components/Overview.jsx";

export default function Players({ notify }) {
    const [search, setSearch] = useState("");
    const [players, setPlayers] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            request("GET", "/players?search=" + encodeURIComponent(search))
                .then(setPlayers)
                .catch((error) => notify(error.message, "bad"));
        }, 200);

        return () => clearTimeout(timer);
    }, [search, notify]);

    return (
        <>
            <PageHead title="Players" detail={players == null ? "Loading…" : `${players.length} shown`}>
                <input className="search" placeholder="Search penguin names" value={search} onChange={(event) => setSearch(event.target.value)} autoFocus />
            </PageHead>

            <Overview />

            <div className="cards">
                {players != null && players.map((player) => (
                    <a key={player.id} className="player-card" href={"/admin/players/" + player.id}>
                        <Penguin color={player.penguin_color} size={64} />
                        <span className="player-card-text">
                            <span className="player-name">{player.username}</span>
                            <span className="mono">#{player.id}</span>
                            <PlayerStatus player={player} />
                        </span>
                    </a>
                ))}
            </div>

            {players != null && players.length === 0 && <div className="empty">No penguins match “{search}”.</div>}
        </>
    );
}
