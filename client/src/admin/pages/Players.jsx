import { useEffect, useState } from "react";
import { request } from "../api.js";
import { PenguinHead } from "../components/Art.jsx";
import Pager from "../components/Pager.jsx";
import { MiniCard, PlayerFlag } from "../components/PlayerCard.jsx";
import { PlayerFace, getPlace } from "../components/PlayerStatus.jsx";
import Select from "../components/Select.jsx";
import Tabs from "../components/Tabs.jsx";
import Window from "../components/Window.jsx";

const STORAGE_KEY = "players-page";
const VIEW_KEY = "players-view";
const REFRESH_MS = 10000;

const FILTERS = [
    { key: "", label: "All" },
    { key: "online", label: "Online" },
    { key: "warned", label: "Warned" },
    { key: "banned", label: "Banned" },
    { key: "unverified", label: "Email not verified" }
];

const SORTS = [
    { key: "online", label: "Online first" },
    { key: "name", label: "Name" },
    { key: "newest", label: "Newest" },
    { key: "flagged", label: "Most flagged" }
];

const VIEWS = [
    { key: "cards", label: "Cards" },
    { key: "list", label: "List" }
];

function readSaved() {
    return { search: "", filter: "", sort: "online", page: 1, ...JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}") };
}

export default function Players({ notify }) {
    const [query, setQuery] = useState(readSaved);
    const [view, setView] = useState(localStorage.getItem(VIEW_KEY) ?? "cards");
    const [result, setResult] = useState(null);

    useEffect(() => {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(query));
        const load = () => {
            request("GET", "/players?" + new URLSearchParams(query)).then(setResult).catch((error) => notify(error.message, "bad"));
        };
        const firstLoad = setTimeout(load, 200);
        const refresh = setInterval(load, REFRESH_MS);

        return () => {
            clearTimeout(firstLoad);
            clearInterval(refresh);
        };
    }, [query, notify]);

    const change = (field) => (value) => setQuery({ ...query, page: 1, [field]: value });

    const changeView = (value) => {
        localStorage.setItem(VIEW_KEY, value);
        setView(value);
    };

    const changePage = (page) => {
        setQuery({ ...query, page: page });
        window.scrollTo({ top: 0 });
    };

    return (
        <Window title="Players" side={<Counts />}>
            <div className="tools">
                <input type="search" placeholder="Name or ID" value={query.search} onChange={(event) => change("search")(event.target.value)} autoFocus />
                <Tabs options={FILTERS} value={query.filter} onChange={change("filter")} />
                <span className="spacer" />
                <Select label="Sort players" options={SORTS} value={query.sort} onChange={change("sort")} />
                <Tabs options={VIEWS} value={view} onChange={changeView} />
            </div>

            {result == null && <p className="empty">Loading…</p>}
            {result != null && result.players.length === 0 && <p className="empty">No penguins match that.</p>}
            {result != null && view === "cards" && <div className="mini-cards">{result.players.map((player) => <MiniCard key={player.id} player={player} />)}</div>}
            {result != null && view === "list" && <div className="buddies">{result.players.map((player) => <BuddyRow key={player.id} player={player} />)}</div>}
            {result != null && <Pager page={result.page} pages={result.pages} onChange={changePage} />}
        </Window>
    );
}

function Counts() {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const load = () => request("GET", "/stats").then(setStats).catch(() => null);
        load();
        const timer = setInterval(load, 15000);

        return () => clearInterval(timer);
    }, []);

    if(stats == null) {
        return null;
    }

    return (
        <p className="counts">
            <b>{stats.players.toLocaleString()}</b> penguins
            <b>{stats.online}</b> online
            <b>{stats.active_bans}</b> banned
            <b>{stats.messages_today.toLocaleString()}</b> messages today, {stats.flagged_today} flagged
        </p>
    );
}

function BuddyRow({ player }) {
    return (
        <a className="buddy" href={"/admin/players/" + player.id}>
            <PlayerFace player={player} size={26} />
            <PenguinHead penguin={player} size={42} />
            <b>{player.username}</b>
            <span>#{player.id}</span>
            <span>{getPlace(player)}</span>
            <span><PlayerFlag player={player} /></span>
            <span>{player.flagged > 0 && `${player.flagged} flagged`}</span>
        </a>
    );
}
