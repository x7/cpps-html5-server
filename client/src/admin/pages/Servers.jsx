import { useEffect, useState } from "react";
import { request } from "../api.js";
import { PenguinHead } from "../components/Art.jsx";
import Icon from "../components/Icon.jsx";
import Window from "../components/Window.jsx";

const REFRESH_MS = 10000;

function groupByRoom(players) {
    const rooms = {};
    for(const player of players) {
        const room = player.room ?? "Not in a room";
        rooms[room] = rooms[room] ?? [];
        rooms[room].push(player);
    }

    return Object.entries(rooms).sort(([first], [second]) => first.localeCompare(second));
}

export default function Servers({ notify }) {
    const [result, setResult] = useState(null);
    const [picked, setPicked] = useState(null);

    useEffect(() => {
        const load = () => {
            request("GET", "/servers").then(setResult).catch((error) => notify(error.message, "bad"));
        };
        load();
        const timer = setInterval(load, REFRESH_MS);

        return () => clearInterval(timer);
    }, [notify]);

    if(result == null) {
        return <Window title="Servers"><p className="empty">Loading…</p></Window>;
    }

    const { servers, players } = result;
    const running = servers.filter((server) => server.running).length;
    const choosing = players.filter((player) => player.serverId == null);
    const shown = servers.find((server) => server.id === picked) ?? servers[0];
    const getPlayers = (server) => players.filter((player) => player.serverId === server.id);

    return (
        <Window title="Servers" side={<p className="counts"><b>{running}</b> of {servers.length} running <b>{players.length}</b> penguins connected</p>}>
            <div className="server-split">
                <div className="server-list">
                    {servers.map((server) => (
                        <ServerTile key={server.id} server={server} online={getPlayers(server).length} isPicked={server === shown} onPick={() => setPicked(server.id)} />
                    ))}
                    {choosing.length > 0 && <div className="choosing"><h3>Choosing a server</h3><RoomPlayers players={choosing} /></div>}
                </div>
                <ServerRooms server={shown} players={getPlayers(shown)} />
            </div>
        </Window>
    );
}

function ServerTile({ server, online, isPicked, onPick }) {
    const bars = Math.min(5, Math.max(1, Math.ceil(online / server.maxPlayers * 5)));

    return (
        <button className={isPicked ? "server on" : "server"} onClick={onPick}>
            <b>{server.name}</b>
            {server.safeChat && <Icon name="chat" size={24} />}
            <span>{server.running ? `${online} of ${server.maxPlayers}` : "Not running"}</span>
            {server.running && <Icon name={"bars" + bars} className="bars" />}
        </button>
    );
}

function ServerRooms({ server, players }) {
    return (
        <div className="sheet server-rooms">
            <h2>{server.name}<small>Port {server.port}{server.safeChat && ", safe chat only"}</small></h2>
            {players.length === 0 && <p className="empty">{server.running ? "Nobody is on this server." : "This server isn't running."}</p>}
            <div className="rooms">
                {groupByRoom(players).map(([room, list]) => (
                    <section key={room}><h3>{room}<span>{list.length}</span></h3><RoomPlayers players={list} /></section>
                ))}
            </div>
        </div>
    );
}

function RoomPlayers({ players }) {
    return players.map((player) => (
        <a key={player.id} className="room-player" href={"/admin/players/" + player.id}><PenguinHead penguin={player} size={36} />{player.username}</a>
    ));
}
