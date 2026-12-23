import { useEffect, useRef, useState } from "react";
import { countOf } from "../format.js";
import { useArrowKeys } from "../hooks/useArrowKeys.js";
import { usePolling } from "../hooks/usePolling.js";
import { useSending } from "../hooks/useSending.js";
import { useShortcut } from "../hooks/useShortcut.js";
import { isBeingHandled } from "../reports.js";
import { listPublicRooms } from "../rooms.js";
import { getRoomLink, scrollPage } from "../route.js";
import { PenguinHead } from "../components/Art.jsx";
import { Panel } from "../components/Frames.jsx";
import Icon from "../components/Icon.jsx";
import PersonRow from "../components/PersonRow.jsx";
import PlayerCard from "../components/PlayerCard.jsx";
import ReportSummary from "../components/ReportSummary.jsx";
import RoomArt from "../components/RoomArt.jsx";
import RoomLog from "../components/RoomLog.jsx";
import Said from "../components/Said.jsx";
import { Pending } from "../components/States.jsx";

const SHOWN_HEADS = 3;
const SHOWN_REPORTS = 5;
const SHOWN_NAMES = 5;

export default function Home() {
    const [picked, setPicked] = useState(null);
    const [penguin, setPenguin] = useState(null);
    const [said, setSaid] = useState(null);
    const { data: result, failed } = usePolling("/servers", 5);
    const rooms = result == null ? [] : listPublicRooms(result.players);
    const room = rooms.find((entry) => entry.name === picked) ?? rooms[0];
    const close = () => setPenguin(null);

    const inspect = (player) => {
        setPenguin(player);
        scrollPage(0);
    };

    const read = (message) => {
        setSaid(message);
        close();
    };

    const enter = (name) => {
        setPicked(name);
        close();
    };
    useArrowKeys(said == null ? rooms.map((entry) => entry.name) : [], room?.name, enter);
    useShortcut("Escape", said == null ? close : () => setSaid(null), said != null || penguin != null);

    if(room == null) {
        return <Pending failed={failed} />;
    }

    return (
        <>
            {said != null && <Said key={said.id} message={said} backLabel="Back to Live" onBack={() => setSaid(null)} />}
            <div className="screen columns live" hidden={said != null}>
                <Rooms rooms={rooms} shown={room} onPick={enter} />
                <Panel className="room" key={room.name} aria-label={room.name}>
                    <div className="room-photo"><RoomArt room={room.name} isLarge /></div>
                    <div className="conversation-title">
                        <h1>{room.name}</h1>
                        <p>{room.people.length === 0 ? "Nobody is in here" : countOf(room.people.length, "penguin")}, every server</p>
                        <a className="button" href={getRoomLink(room.name)}>Open in Chat</a>
                    </div>
                    {room.people.length > 0 && <People people={room.people} picked={penguin} onPick={inspect} />}
                    <RoomLog room={room.name} onPick={read} />
                </Panel>
                {penguin == null && <Waiting result={result} />}
                {penguin != null && <PlayerCard key={penguin.id} penguin={penguin} onClose={close} />}
            </div>
        </>
    );
}

function Rooms({ rooms, shown, onPick }) {
    const list = useRef(null);
    const busy = rooms.filter((room) => room.people.length > 0);
    const empty = rooms.filter((room) => room.people.length === 0);

    useEffect(() => {
        list.current.querySelector("[aria-current]").scrollIntoView({ block: "nearest", inline: "nearest" });
    }, [shown.name]);

    return (
        <nav className="rooms" aria-label="Rooms" ref={list}>
            {busy.length > 0 && <div className="busy-rooms">{busy.map((room) => <RoomTile key={room.name} room={room} isPicked={room === shown} onPick={onPick} />)}</div>}
            <details className="panel empty-rooms" open>
                <summary><h3>Empty rooms<span className="count">{empty.length}</span></h3><Icon name="caret-down" size={13} /></summary>
                <div>
                    {empty.map(({ name }) => (
                        <button key={name} className="row" aria-current={name === shown.name ? "true" : undefined} onClick={() => onPick(name)}><RoomArt room={name} /><b>{name}</b></button>
                    ))}
                </div>
            </details>
        </nav>
    );
}

function RoomTile({ room, isPicked, onPick }) {
    const { name, people } = room;

    return (
        <button className="room-tile" aria-current={isPicked ? "true" : undefined} onClick={() => onPick(name)}>
            <RoomArt room={name} />
            <b>{name}</b>
            <span className="heads">
                {people.slice(0, SHOWN_HEADS).map((player) => <PenguinHead key={player.id} penguin={player} size={30} />)}
                {people.length}
            </span>
        </button>
    );
}

function People({ people, picked, onPick }) {
    return (
        <div className="people">
            {people.map((player) => (
                <button key={player.id} aria-pressed={player.id === picked?.id} onClick={() => onPick(player)}><PenguinHead penguin={player} size={34} />{player.username}<small>{player.server}</small></button>
            ))}
        </div>
    );
}

function Waiting({ result }) {
    const { data: allReports } = usePolling("/reports?handled=false", 10);
    const { data: names } = usePolling("/usernames?denied=false", 10);
    useSending();
    const { servers, players } = result;
    const reports = (allReports ?? []).filter((report) => !isBeingHandled(report));

    return (
        <Panel className="waiting-list" title={players.length === 0 ? "Nobody online" : `${players.length.toLocaleString()} online`}>
            <Servers servers={servers} players={players} />
            <h3>Reports<a href="/admin/reports">{reports.length === 0 ? "History" : "See all"}</a></h3>
            {allReports != null && reports.length === 0 && <p className="nothing">No open reports.</p>}
            {reports.slice(0, SHOWN_REPORTS).map((report) => <PersonRow key={report.id} penguin={report} time={report.created_at} href={"/admin/reports?report=" + report.id}><ReportSummary report={report} /></PersonRow>)}
            <h3>New names<a href="/admin/usernames">{names?.total > 0 ? "See all" : "Denied"}</a></h3>
            {names?.total === 0 && <p className="nothing">Every name has been checked.</p>}
            {names?.penguins.slice(0, SHOWN_NAMES).map((entry) => <PersonRow key={entry.id} penguin={entry} time={entry.created_at} href="/admin/usernames" />)}
        </Panel>
    );
}

function Servers({ servers, players }) {
    return (
        <ul className="servers">
            {servers.map((server) => (
                <li key={server.id}>
                    <a href={"/admin/chat?" + new URLSearchParams({ server: server.name })}>{server.name}</a>
                    {server.running && <span>{players.filter((player) => player.serverId === server.id).length} online{server.safeChat && ", safe chat"}</span>}
                    {!server.running && <span>Not running</span>}
                </li>
            ))}
        </ul>
    );
}
