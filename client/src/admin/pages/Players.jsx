import { useEffect, useState } from "react";
import { countOf } from "../format.js";
import { usePolling } from "../hooks/usePolling.js";
import { LEFT_RIGHT, useArrowKeys } from "../hooks/useArrowKeys.js";
import { goTo, scrollPage } from "../route.js";
import { PenguinHead } from "../components/Art.jsx";
import Dropdown from "../components/Dropdown.jsx";
import { Page } from "../components/Frames.jsx";
import Icon from "../components/Icon.jsx";
import Pager from "../components/Pager.jsx";
import { Place, PlayerFlag, PlayerPhoto } from "../components/PlayerBits.jsx";
import Profile from "../components/Profile.jsx";
import SearchBox from "../components/SearchBox.jsx";
import { Empty, Pending } from "../components/States.jsx";
import Tabs from "../components/Tabs.jsx";

const STORAGE_KEY = "players-page";
const VIEW_KEY = "players-view";

const FILTERS = [
    { key: "", label: "Everyone" },
    { key: "online", label: "Online" },
    { key: "banned", label: "Banned" },
    { key: "muted", label: "Muted" },
    { key: "warned", label: "Warned" },
    { key: "unverified", label: "Email not verified" }
];

const NOBODY = {
    online: "Nobody is online right now",
    banned: "Nobody is banned",
    muted: "Nobody is muted",
    warned: "Nobody has a warning"
};

const SORTS = [
    { key: "online", label: "Online first" },
    { key: "name", label: "Name" },
    { key: "newest", label: "Newest" },
    { key: "flagged", label: "Most flagged" }
];

const VIEWS = [
    { key: "cards", label: <><Icon name="squares-four" size={17} />Photos</> },
    { key: "list", label: <><Icon name="rows" size={17} />List</> }
];

function readSaved() {
    return { search: "", filter: "", sort: "online", page: 1, ...JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}") };
}

export default function Players({ id, moderator }) {
    const [query, setQuery] = useState(readSaved);
    const { data: result, failed } = usePolling("/players?" + new URLSearchParams(query), 10);

    useEffect(() => {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(query));
    }, [query]);

    const change = (field) => (value) => setQuery({ ...query, page: 1, [field]: value });
    const players = result?.players ?? [];
    const idx = players.findIndex((player) => player.id === id);
    useArrowKeys(id == null ? [] : players.map((player) => player.id), id, (next) => goTo("/admin/players/" + next), LEFT_RIGHT);
    if(id == null) {
        return <Directory query={query} result={result} failed={failed} onChange={change} onPage={(page) => setQuery({ ...query, page: page })} />;
    }

    return <Profile key={id} id={id} seed={players[idx]} before={players[idx - 1]} after={idx === -1 ? null : players[idx + 1]} isAdmin={moderator.role === "admin"} />;
}

function getEmptyText({ search, filter }) {
    return search === "" && NOBODY[filter] != null ? NOBODY[filter] : "No penguins match that";
}

function Directory({ query, result, failed, onChange, onPage }) {
    const [view, setView] = useState(localStorage.getItem(VIEW_KEY) ?? "cards");
    const { data: stats } = usePolling("/stats", 15);

    const changePage = (page) => {
        onPage(page);
        scrollPage(0);
    };

    const changeView = (value) => {
        localStorage.setItem(VIEW_KEY, value);
        setView(value);
    };

    return (
        <Page
            className="players"
            title="Players"
            note={stats != null && `${countOf(stats.players, "penguin")}, ${stats.online.toLocaleString()} online, ${stats.active_bans.toLocaleString()} banned`}
            toolbar={(
                <>
                    <SearchBox label="Name or ID" value={query.search} onChange={onChange("search")} autoFocus />
                    <Dropdown label="Show" options={FILTERS} value={query.filter} onChange={onChange("filter")} />
                    <Dropdown label="Sort" options={SORTS} value={query.sort} onChange={onChange("sort")} />
                    <Tabs label="View" options={VIEWS} value={view} onChange={changeView} />
                </>
            )}
        >
            {result == null && <Pending failed={failed} />}
            {result?.players.length === 0 && <Empty title={getEmptyText(query)} />}
            {result != null && view === "cards" && <div className="tiles">{result.players.map((player) => <Tile key={player.id} player={player} />)}</div>}
            {result != null && view === "list" && <PlayerTable players={result.players} />}
            {result != null && <Pager page={result.page} pages={result.pages} onChange={changePage} />}
        </Page>
    );
}

function Tile({ player }) {
    return (
        <a className={player.activeBan == null ? "tile" : "tile banned"} href={"/admin/players/" + player.id}>
            <PlayerPhoto penguin={player} size={220} hasBackground />
            <b>{player.username}</b>
            <Place player={player} />
            <PlayerFlag player={player} />
        </a>
    );
}

function PlayerTable({ players }) {
    return (
        <div className="box player-table">
            {players.map((player) => (
                <a key={player.id} href={"/admin/players/" + player.id}>
                    <PenguinHead penguin={player} size={40} />
                    <b>{player.username}</b>
                    <span>P{player.id}</span>
                    <Place player={player} />
                    <span>{player.flagged > 0 && `${player.flagged} flagged`}</span>
                    <PlayerFlag player={player} />
                </a>
            ))}
        </div>
    );
}
