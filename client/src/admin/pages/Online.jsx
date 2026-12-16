import { useEffect, useState } from "react";
import { request } from "../api.js";
import PageHead from "../components/PageHead.jsx";
import RoomList from "../components/RoomList.jsx";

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

    return (
        <>
            <PageHead title="Online now" detail={players == null ? "Loading…" : `${players.length} penguins connected · refreshes every 10s`} />

            {players != null && players.length === 0 && <div className="empty">Nobody is online right now.</div>}

            {players != null && <RoomList players={players} showServer />}
        </>
    );
}
