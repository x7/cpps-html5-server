import { useEffect, useState } from "react";
import { request } from "../api.js";
import PageHead from "../components/PageHead.jsx";
import { Penguin } from "../components/Art.jsx";

export default function Online({ notify }) {
    const [players, setPlayers] = useState(null);

    useEffect(() => {
        const load = () => {
            request("GET", "/online").then(setPlayers).catch((error) => notify(error.message, "bad"));
        };
        load();
        const timer = setInterval(load, 10000);

        return () => clearInterval(timer);
    }, [notify]);

    const rooms = {};
    for(const player of players ?? []) {
        const room = player.room ?? "Not in a room";
        rooms[room] = rooms[room] ?? [];
        rooms[room].push(player);
    }

    return (
        <>
            <PageHead title="Online now" detail={players == null ? "Loading…" : `${players.length} penguins connected · refreshes every 10s`} />

            {players != null && players.length === 0 && <div className="empty">Nobody is online right now.</div>}

            <div className="rooms">
                {Object.entries(rooms).sort().map(([room, list]) => (
                    <section key={room} className="room">
                        <h2>{room}<span className="count">{list.length}</span></h2>
                        <div className="room-players">
                            {list.map((player) => (
                                <a key={player.id} className="room-player" href={"/admin/players/" + player.id}>
                                    <Penguin color={player.color} size={48} />
                                    <span>{player.username}</span>
                                </a>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </>
    );
}
