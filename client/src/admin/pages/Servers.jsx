import { useEffect, useState } from "react";
import { request } from "../api.js";
import PageHead from "../components/PageHead.jsx";
import RoomList from "../components/RoomList.jsx";

const REFRESH_MS = 10000;

export default function Servers({ notify }) {
    const [result, setResult] = useState(null);

    useEffect(() => {
        const load = () => {
            request("GET", "/servers").then(setResult).catch((error) => notify(error.message, "bad"));
        };
        load();
        const timer = setInterval(load, REFRESH_MS);

        return () => clearInterval(timer);
    }, [notify]);

    if(result == null) {
        return <PageHead title="Servers" detail="Loading…" />;
    }

    const { servers, players } = result;
    const running = servers.filter((server) => server.running).length;
    const choosing = players.filter((player) => player.serverId == null);

    return (
        <>
            <PageHead title="Servers" detail={`${running} of ${servers.length} running · ${players.length} penguins connected · refreshes every 10s`} />

            {servers.map((server) => (
                <ServerSection key={server.id} server={server} players={players.filter((player) => player.serverId === server.id)} />
            ))}

            {choosing.length > 0 && (
                <section className="server">
                    <h2>Choosing a server</h2>
                    <RoomList players={choosing} />
                </section>
            )}
        </>
    );
}

function ServerSection({ server, players }) {
    return (
        <section className="server">
            <header className="server-head">
                <h2>{server.name}</h2>
                <span className={server.running ? "pill pill-online" : "pill pill-ban"}>{server.running ? "Running" : "Not running"}</span>
                <span className="muted">{players.length} / {server.maxPlayers} players</span>
                <span className="muted">Port {server.port}</span>
                {server.safeChat && <span className="pill">Safe chat only</span>}
            </header>

            {players.length === 0 && <p className="muted">Nobody is on this server.</p>}
            {players.length > 0 && <RoomList players={players} />}
        </section>
    );
}
