import { useEffect, useRef, useState } from "react";
import { request } from "../api.js";
import { countOf } from "../format.js";
import { usePages } from "../hooks/usePages.js";
import { usePolling } from "../hooks/usePolling.js";
import { useShortcut } from "../hooks/useShortcut.js";
import { listRooms } from "../rooms.js";
import { getPageScroll, scrollPage } from "../route.js";
import { Page } from "../components/Frames.jsx";
import Icon from "../components/Icon.jsx";
import MessageList from "../components/MessageList.jsx";
import PagedList from "../components/PagedList.jsx";
import Said from "../components/Said.jsx";
import SearchBox from "../components/SearchBox.jsx";
import ServerDropdown from "../components/ServerDropdown.jsx";
import { Empty } from "../components/States.jsx";
import SideFilter from "../components/SideFilter.jsx";
import Tabs from "../components/Tabs.jsx";

const STATUSES = [
    { key: "", label: "Everything" },
    { key: "flagged", label: "Flagged" },
    { key: "blocked", label: "Blocked" },
    { key: "warned", label: "Warned" },
    { key: "banned", label: "Auto bans" },
    { key: "muted", label: "Muted" }
];

function readLinkedFilters() {
    const linked = new URLSearchParams(window.location.search);

    return { status: linked.get("status") ?? "", search: "", server: linked.get("server") ?? "", room: linked.get("room") ?? "" };
}

function getRoomOptions(known, players) {
    const talked = known.map((entry) => entry.room);
    const rooms = listRooms(players, talked).map(({ name, people }) => ({ key: name, label: name, people: people.length, isQuiet: people.length === 0 && !talked.includes(name) }));
    const busy = rooms.filter((room) => !room.isQuiet);
    const quiet = rooms.filter((room) => room.isQuiet);
    if(quiet.length > 0) {
        quiet[0].heading = "No chat in 30 days";
    }

    return [{ key: "", label: "All rooms", people: players.length }, ...busy, ...quiet];
}

export default function Chat() {
    const [filters, setFilters] = useState(readLinkedFilters);
    const [known, setKnown] = useState([]);
    const [paused, setPaused] = useState(false);
    const [picked, setPicked] = useState(null);
    const position = useRef(0);
    const chat = usePages("/chat", filters, 3, paused);
    const { data: stats } = usePolling("/stats", 15);
    const { data: result } = usePolling("/servers", 5);
    const players = (result?.players ?? []).filter((player) => filters.server === "" || player.server === filters.server);
    const isFiltered = Object.values(filters).some((value) => value !== "");
    useShortcut("Escape", () => setPicked(null), picked != null);

    useEffect(() => {
        request("GET", "/chat/rooms").then(setKnown).catch(() => null);
    }, []);

    useEffect(() => {
        scrollPage(picked == null ? position.current : 0);
    }, [picked]);

    const change = (field) => (value) => {
        setFilters({ ...filters, [field]: value });
        chat.goToNewest();
    };

    const pick = (message) => {
        position.current = getPageScroll();
        setPicked(message);
    };

    return (
        <>
            {picked != null && <Said key={picked.id} message={picked} backLabel="Back to chat" onBack={() => setPicked(null)} />}
            <Page
                className="chat"
                hidden={picked != null}
                title={filters.room || "All rooms"}
                note={stats != null && `${countOf(stats.messages_today, "message")} today, ${stats.flagged_today.toLocaleString()} flagged`}
                tools={<PageTools chat={chat} paused={paused} onPause={() => setPaused(!paused)} />}
                toolbar={(
                    <>
                        <SearchBox label="Name or message" value={filters.search} onChange={change("search")} />
                        <ServerDropdown value={filters.server} onChange={change("server")} />
                        <Tabs label="Show" options={STATUSES} value={filters.status} onChange={change("status")} />
                    </>
                )}
                side={<SideFilter title="Rooms" hasArt options={getRoomOptions(known, players)} value={filters.room} onChange={change("room")} />}
            >
                <PagedList list={chat} word="Messages" hasKeys={picked == null} empty={<NoMessages isFiltered={isFiltered} />}>
                    {(messages) => <MessageList messages={messages} fresh={chat.fresh} onPick={pick} />}
                </PagedList>
            </Page>
        </>
    );
}

function PageTools({ chat, paused, onPause }) {
    if(chat.page > 1) {
        return <button className="button" onClick={() => chat.changePage(1)}><Icon name="arrow-left" size={15} />Newest messages</button>;
    }

    return <button className={paused ? "button primary" : "button"} onClick={onPause}><Icon name={paused ? "play" : "pause"} size={15} />{paused ? "Resume" : "Pause"}</button>;
}

function NoMessages({ isFiltered }) {
    if(isFiltered) {
        return <Empty title="No messages match">Try another word, room, server or status.</Empty>;
    }

    return <Empty title="Nobody has said anything yet">New messages show up here by themselves.</Empty>;
}
