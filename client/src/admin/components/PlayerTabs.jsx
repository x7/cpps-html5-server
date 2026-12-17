import { useEffect, useState } from "react";
import { request } from "../api.js";
import { formatDate, timeAgo } from "../format.js";
import { ItemIcon, PenguinHead } from "./Art.jsx";
import ChatTable from "./ChatTable.jsx";
import LogTable from "./LogTable.jsx";
import Pager from "./Pager.jsx";
import Select from "./Select.jsx";
import ServerSelect from "./ServerSelect.jsx";
import { useFeed } from "./useFeed.js";

const ROWS_PER_PAGE = 25;

const ITEM_TYPES = {
    1: "Head", 2: "Face", 3: "Neck", 4: "Body", 5: "Hand",
    6: "Feet", 7: "Pins", 8: "Backgrounds", 9: "Awards", 10: "Colours"
};

function Paged({ list, empty, children }) {
    const [page, setPage] = useState(1);
    const pages = Math.max(1, Math.ceil(list.length / ROWS_PER_PAGE));
    const current = Math.min(page, pages);
    const start = (current - 1) * ROWS_PER_PAGE;
    if(list.length === 0) {
        return <p className="empty">{empty}</p>;
    }

    return (
        <>
            {children(list.slice(start, start + ROWS_PER_PAGE))}
            <Pager page={current} pages={pages} onChange={setPage} />
        </>
    );
}

export function ChatTab({ username, notify }) {
    const [server, setServer] = useState("");
    const [flaggedOnly, setFlaggedOnly] = useState(false);
    const feed = useFeed("/chat", { username: username, server: server, status: flaggedOnly ? "flagged" : "" }, notify, 4);
    const messages = feed.entries ?? [];

    return (
        <>
            <div className="sheet-tools">
                <ServerSelect value={server} onChange={setServer} />
                <label><input type="checkbox" checked={flaggedOnly} onChange={(event) => setFlaggedOnly(event.target.checked)} /> Only flagged messages</label>
            </div>
            {feed.entries != null && messages.length === 0 && <p className="empty">No messages to show.</p>}
            <div className="player-chat"><ChatTable messages={messages} fresh={feed.fresh} hidePenguin /></div>
            {feed.hasMore && messages.length > 0 && <button className="more" onClick={feed.loadMore}>Load older messages</button>}
        </>
    );
}

export function HistoryTab({ actions }) {
    return <Paged list={actions} empty="Staff haven't done anything here yet.">{(rows) => <LogTable entries={rows} hidePenguin />}</Paged>;
}

export function LoginsTab({ logins }) {
    return (
        <Paged list={logins} empty="No logins yet.">
            {(rows) => (
                <table className="log">
                    <tbody>
                        {rows.map((login) => <tr key={login.id}><td>{formatDate(login.created_at)}</td><td>{login.ip}</td><td className="right">{timeAgo(login.created_at)}</td></tr>)}
                    </tbody>
                </table>
            )}
        </Paged>
    );
}

export function SameIpTab({ penguins }) {
    return (
        <Paged list={penguins} empty="No other penguins have logged in from the same IP.">
            {(rows) => (
                <ul className="same-ip">
                    {rows.map((penguin) => (
                        <li key={penguin.id}>
                            <a href={"/admin/players/" + penguin.id}>
                                <PenguinHead penguin={penguin} size={52} />
                                <b>{penguin.username}</b>
                                <span>{penguin.ips}</span>
                                <span>Last seen {timeAgo(penguin.last_seen)}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </Paged>
    );
}

export function InventoryTab({ player, canEdit, notify, onChanged }) {
    const [type, setType] = useState("0");
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [result, setResult] = useState(null);
    const [removing, setRemoving] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            request("GET", `/players/${player.id}/inventory?type=${type}&search=${encodeURIComponent(search)}&page=${page}`)
                .then(setResult)
                .catch((error) => notify(error.message, "bad"));
        }, 200);

        return () => clearTimeout(timer);
    }, [player, type, search, page, notify]);

    const remove = async (item) => {
        if(removing !== item.id) {
            setRemoving(item.id);
            return;
        }

        try {
            await request("POST", `/players/${player.id}/inventory/remove`, { itemId: item.id });
            notify(`Removed ${item.name}`, "good");
            setRemoving(null);
            onChanged();
        } catch(error) {
            notify(error.message, "bad");
        }
    };

    const changeFilter = (setter) => (value) => {
        setter(value);
        setPage(1);
    };

    if(result == null) {
        return <p className="empty">Loading…</p>;
    }

    const owned = result.counts.reduce((sum, entry) => sum + entry.total, 0);
    const types = [{ key: "0", label: `All items (${owned})` }];
    for(const entry of result.counts) {
        types.push({ key: String(entry.type), label: `${ITEM_TYPES[entry.type] ?? "Other"} (${entry.total})` });
    }

    return (
        <>
            <div className="sheet-tools">
                <input type="search" placeholder="Item name" value={search} onChange={(event) => changeFilter(setSearch)(event.target.value)} />
                <Select label="Item type" options={types} value={type} onChange={changeFilter(setType)} />
            </div>
            {result.items.length === 0 && <p className="empty">No items to show.</p>}
            <ul className="slots">
                {result.items.map((item) => (
                    <li key={item.id}>
                        <span className="slot"><ItemIcon id={item.id} size={70} /></span>
                        {item.name || "Unnamed"}
                        <small>#{item.id}</small>
                        {canEdit && <button className={removing === item.id ? "sure" : ""} onClick={() => remove(item)}>{removing === item.id ? "Click again" : "Remove"}</button>}
                    </li>
                ))}
            </ul>
            <Pager page={result.page} pages={result.pages} onChange={setPage} />
        </>
    );
}
