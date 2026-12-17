import { useEffect, useState } from "react";
import { request } from "../api.js";
import { clock } from "../format.js";
import ChatTable from "../components/ChatTable.jsx";
import PlayerActions from "../components/PlayerActions.jsx";
import Select from "../components/Select.jsx";
import ServerSelect from "../components/ServerSelect.jsx";
import Tabs from "../components/Tabs.jsx";
import Window from "../components/Window.jsx";
import { useFeed } from "../components/useFeed.js";

const STATUSES = [
    { key: "", label: "All" },
    { key: "flagged", label: "Flagged" },
    { key: "blocked", label: "Blocked" },
    { key: "warned", label: "Warned" },
    { key: "banned", label: "Auto bans" }
];

function getRoomOptions(rooms) {
    const names = new Set(rooms.map((entry) => entry.room));
    const options = [...names].filter(Boolean).sort().map((name) => ({ key: name, label: name }));

    return [{ key: "", label: "All rooms" }, ...options];
}

export default function Chat({ notify }) {
    const [filters, setFilters] = useState({ status: "", search: "", server: "", room: "" });
    const [rooms, setRooms] = useState([]);
    const [paused, setPaused] = useState(false);
    const [picked, setPicked] = useState(null);
    const feed = useFeed("/chat", filters, notify, 3, paused);

    useEffect(() => {
        request("GET", "/chat/rooms").then(setRooms).catch(() => null);
    }, []);

    const change = (field) => (value) => setFilters({ ...filters, [field]: value });
    const messages = feed.entries ?? [];

    const side = (
        <>
            <p className="counts">{paused ? "Paused" : "New messages show up by themselves"}</p>
            <button className={paused ? "button gold" : "button"} onClick={() => setPaused(!paused)}>{paused ? "Resume" : "Pause"}</button>
        </>
    );

    return (
        <Window title="Chat" side={side}>
            <div className="tools">
                <input type="search" placeholder="Name, message or room" value={filters.search} onChange={(event) => change("search")(event.target.value)} />
                <Tabs options={STATUSES} value={filters.status} onChange={change("status")} />
                <span className="spacer" />
                <ServerSelect value={filters.server} onChange={change("server")} />
                <Select label="Room" options={getRoomOptions(rooms)} value={filters.room} onChange={change("room")} />
            </div>

            <div className="sheet">
                {feed.entries != null && messages.length === 0 && <p className="empty">No messages to show.</p>}
                {messages.length > 0 && (
                    <ChatTable messages={messages} picked={picked} fresh={feed.fresh} onPick={(id) => setPicked(id === picked ? null : id)}>
                        {(message) => <Around message={message} notify={notify} />}
                    </ChatTable>
                )}
                {feed.hasMore && <button className="more" onClick={feed.loadMore}>Load older messages</button>}
            </div>
        </Window>
    );
}

function Around({ message, notify }) {
    const [lines, setLines] = useState(null);

    useEffect(() => {
        request("GET", `/chat/${message.id}/around`).then(setLines).catch((error) => notify(error.message, "bad"));
    }, [message.id, notify]);

    if(lines == null) {
        return null;
    }

    return (
        <>
            <h3>{lines.length > 1 ? `Said around the same time in ${message.room}` : "Nobody else was talking around then"}</h3>
            {lines.length > 1 && (
                <ol>
                    {lines.map((line) => <li key={line.id} className={line.id === message.id ? "this" : ""}><time>{clock(line.created_at)}</time><b>{line.username}</b><span>{line.message}</span></li>)}
                </ol>
            )}
            {message.penguin_id != null && <PlayerActions player={{ ...message, id: message.penguin_id }} onlyModerate notify={notify} onChanged={() => null} />}
        </>
    );
}
