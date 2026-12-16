import { useCallback, useEffect, useState } from "react";
import { request } from "../api.js";
import { clock, formatDate, groupByDay, readableDetails, timeAgo } from "../format.js";
import { ItemIcon, Penguin, getColorName } from "../components/Art.jsx";
import { ActionTag, ChatTag, Who } from "../components/Tags.jsx";
import PlayerStatus from "../components/PlayerStatus.jsx";
import BanControls from "../components/BanControls.jsx";
import EconomyControls from "../components/EconomyControls.jsx";
import Pager from "../components/Pager.jsx";
import { Chips } from "../components/Feed.jsx";

const TABS = [
    { key: "chat", label: "Chat" },
    { key: "inventory", label: "Inventory" },
    { key: "history", label: "Moderation history" },
    { key: "logins", label: "Logins" },
    { key: "sameIp", label: "Same IP" }
];

const ROWS_PER_PAGE = 25;

const ITEM_TYPES = {
    1: "Head", 2: "Face", 3: "Neck", 4: "Body", 5: "Hand",
    6: "Feet", 7: "Pins", 8: "Backgrounds", 9: "Awards", 10: "Colours"
};

function getServerLabel(player) {
    if(!player.online) {
        return "Not connected";
    }

    return player.server || "Choosing a server";
}

export default function PlayerPage({ id, moderator, notify }) {
    const [player, setPlayer] = useState(null);
    const [missing, setMissing] = useState(false);
    const [tab, setTab] = useState("chat");
    const [flaggedOnly, setFlaggedOnly] = useState(false);
    const [inventoryStamp, setInventoryStamp] = useState(0);

    const load = useCallback(() => {
        request("GET", "/players/" + id).then(setPlayer).catch(() => setMissing(true));
    }, [id]);

    const inventoryChanged = useCallback(() => {
        setInventoryStamp((value) => value + 1);
        load();
    }, [load]);

    useEffect(() => {
        load();
        const timer = setInterval(load, 4000);

        return () => clearInterval(timer);
    }, [load]);

    if(missing) {
        return <div className="empty">That penguin doesnt exist. <a href="/admin/players">Back to players</a></div>;
    }

    if(player == null) {
        return <div className="empty">Loading…</div>;
    }

    const resetWarnings = async () => {
        try {
            await request("POST", `/players/${id}/warnings/reset`, {});
            notify("Warnings reset", "good");
            load();
        } catch(error) {
            notify(error.message, "bad");
        }
    };

    const isAdmin = moderator.role === "admin";
    const lastLogin = player.logins.length > 0 ? player.logins[0].created_at : null;
    const chat = player.chat.filter((message) => !flaggedOnly || message.status !== "sent");

    return (
        <div className="player-page">
            <a className="back" href="/admin/players">Players</a>

            <section className="hero">
                <div className="hero-card">
                    <Penguin penguin={player} size={230} />
                </div>

                <div className="hero-info">
                    <div className="hero-title">
                        <h1>{player.username}</h1>
                        <PlayerStatus player={player} />
                    </div>
                    <dl className="facts">
                        <div><dt>Penguin ID</dt><dd className="mono">#{player.id}</dd></div>
                        <div><dt>Email</dt><dd>{player.email_address}</dd></div>
                        <div><dt>Colour</dt><dd className="capital">{getColorName(player.color)} ({player.color})</dd></div>
                        <div><dt>Server</dt><dd>{getServerLabel(player)}</dd></div>
                        <div><dt>Room</dt><dd>{player.room ?? "Not in game"}</dd></div>
                        <div><dt>Last IP</dt><dd className="mono">{player.logins.length > 0 ? player.logins[0].ip : "None yet"}</dd></div>
                    </dl>

                    <div className="stats">
                        <div className="stat coins">
                            <span className="stat-value">{player.coins.toLocaleString()}</span>
                            <span className="stat-label">Coins</span>
                        </div>
                        <div className="stat">
                            <span className="stat-value">{player.loginCounts.week}<small> / {player.loginCounts.total}</small></span>
                            <span className="stat-label">Logins this week / total</span>
                        </div>
                        <div className="stat">
                            <span className="stat-value">{lastLogin == null ? "Never" : timeAgo(lastLogin)}</span>
                            <span className="stat-label">Last login</span>
                        </div>
                        <div className="stat">
                            <span className="stat-value">{player.bans.length}</span>
                            <span className="stat-label">Bans</span>
                        </div>
                        <div className={player.warnings > 0 ? "stat warn" : "stat"}>
                            <span className="stat-value">{player.warnings}<small>/{player.maxWarnings}</small></span>
                            <span className="stat-label">
                                Chat warnings
                                {player.warnings > 0 && <button className="mini" onClick={resetWarnings}>Reset</button>}
                            </span>
                        </div>
                        <div className={player.chatCounts.flagged > 0 ? "stat bad" : "stat"}>
                            <span className="stat-value">{player.chatCounts.flagged}<small> / {player.chatCounts.total}</small></span>
                            <span className="stat-label">Flagged messages</span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="player-columns">
                <section className="panel tabbed">
                    <div className="subtabs">
                        {TABS.map((entry) => (
                            <button key={entry.key} className={tab === entry.key ? "subtab on" : "subtab"} onClick={() => setTab(entry.key)}>{entry.label}</button>
                        ))}
                        {tab === "chat" && (
                            <label className="toggle">
                                <input type="checkbox" checked={flaggedOnly} onChange={(event) => setFlaggedOnly(event.target.checked)} />
                                Only flagged
                            </label>
                        )}
                    </div>

                    {tab === "chat" && <ChatHistory messages={chat} />}
                    {tab === "inventory" && <Inventory playerId={id} stamp={inventoryStamp} canEdit={isAdmin} notify={notify} onChanged={inventoryChanged} />}
                    {tab === "history" && <History player={player} />}
                    {tab === "logins" && <Logins logins={player.logins} />}
                    {tab === "sameIp" && <SameIp penguins={player.sameIp} />}
                </section>

                <div className="side">
                    <BanControls player={player} notify={notify} onChanged={load} />
                    {isAdmin && <EconomyControls player={player} notify={notify} onCoinsChanged={load} onInventoryChanged={inventoryChanged} />}
                </div>
            </div>
        </div>
    );
}

function usePage(list) {
    const [page, setPage] = useState(1);
    const pages = Math.max(1, Math.ceil(list.length / ROWS_PER_PAGE));
    const current = Math.min(page, pages);
    const start = (current - 1) * ROWS_PER_PAGE;

    return { rows: list.slice(start, start + ROWS_PER_PAGE), page: current, pages: pages, setPage: setPage };
}

function ChatHistory({ messages }) {
    const paged = usePage(messages);
    if(messages.length === 0) {
        return <p className="empty">No messages to show.</p>;
    }

    return (
        <>
            <div className="day-groups">
                {groupByDay(paged.rows).map((group) => (
                    <div key={group.label}>
                        <h4 className="day">{group.label}</h4>
                        <ol className="chat-lines">
                            {group.entries.map((message) => (
                                <li key={message.id} className={"line-" + message.status}>
                                    <time>{clock(message.created_at)}</time>
                                    <span className="room-name">{message.room}</span>
                                    <span className="said">{message.message}</span>
                                    {message.status !== "sent" && <ChatTag status={message.status} />}
                                </li>
                            ))}
                        </ol>
                    </div>
                ))}
            </div>
            <Pager page={paged.page} pages={paged.pages} onChange={paged.setPage} />
        </>
    );
}

function typeLabel(name, count) {
    return <>{name}<span className="item-count">{count}</span></>;
}

function Inventory({ playerId, stamp, canEdit, notify, onChanged }) {
    const [type, setType] = useState(0);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [result, setResult] = useState(null);
    const [arming, setArming] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            request("GET", `/players/${playerId}/inventory?type=${type}&search=${encodeURIComponent(search)}&page=${page}`)
                .then(setResult)
                .catch((error) => notify(error.message, "bad"));
        }, 200);

        return () => clearTimeout(timer);
    }, [playerId, type, search, page, stamp, notify]);

    const remove = async (item) => {
        if(arming !== item.id) {
            setArming(item.id);
            return;
        }

        try {
            await request("POST", `/players/${playerId}/inventory/remove`, { itemId: item.id });
            notify(`Removed ${item.name}`, "good");
            setArming(null);
            onChanged();
        } catch(error) {
            notify(error.message, "bad");
        }
    };

    if(result == null) {
        return <p className="empty">Loading…</p>;
    }

    const owned = result.counts.reduce((sum, entry) => sum + entry.total, 0);
    if(owned === 0) {
        return <p className="empty">This penguin doesnt own any items yet.</p>;
    }

    const tabs = [{ key: 0, label: typeLabel("All", owned) }];
    for(const entry of result.counts) {
        tabs.push({ key: entry.type, label: typeLabel(ITEM_TYPES[entry.type] ?? "Other", entry.total) });
    }

    const changeType = (value) => {
        setType(value);
        setPage(1);
    };

    const changeSearch = (value) => {
        setSearch(value);
        setPage(1);
    };

    return (
        <div className="inventory">
            <div className="inventory-bar">
                <input className="search" placeholder="Search item names" value={search} onChange={(event) => changeSearch(event.target.value)} />
                <span className="muted">{result.total} of {owned} items</span>
            </div>

            <Chips options={tabs} value={type} onChange={changeType} />

            {result.items.length === 0 && <p className="empty">No items match “{search}”.</p>}

            <ul className="item-grid">
                {result.items.map((item) => (
                    <li key={item.id} className="item-tile" title={item.name}>
                        <ItemIcon id={item.id} size={52} />
                        <span className="item-name">{item.name || "Unnamed"}</span>
                        <span className="mono">#{item.id}</span>
                        {canEdit && (
                            <button className={arming === item.id ? "tile-remove armed" : "tile-remove"} onClick={() => remove(item)}>
                                {arming === item.id ? "Confirm" : "Remove"}
                            </button>
                        )}
                    </li>
                ))}
            </ul>

            <Pager page={result.page} pages={result.pages} onChange={setPage} />
        </div>
    );
}

function History({ player }) {
    const paged = usePage(player.actions);
    if(player.actions.length === 0) {
        return <p className="empty">Nothing on record. A clean penguin.</p>;
    }

    return (
        <>
            <ol className="timeline">
                {paged.rows.map((entry) => (
                    <li key={entry.id} className={"dot-" + entry.action.replace(/ /g, "-")}>
                        <div className="timeline-head">
                            <ActionTag action={entry.action} />
                            <span>by <Who name={entry.moderator} /></span>
                            <time title={formatDate(entry.created_at)}>{timeAgo(entry.created_at)}</time>
                        </div>
                        {entry.details !== "" && <p>{readableDetails(entry.details)}</p>}
                    </li>
                ))}
            </ol>
            <Pager page={paged.page} pages={paged.pages} onChange={paged.setPage} />
        </>
    );
}

function Logins({ logins }) {
    const paged = usePage(logins);
    if(logins.length === 0) {
        return <p className="empty">No logins recorded yet.</p>;
    }

    return (
        <>
            <ol className="login-list">
                {paged.rows.map((login) => (
                    <li key={login.id}>
                        <span>{formatDate(login.created_at)}</span>
                        <span className="mono">{login.ip}</span>
                        <span className="muted">{timeAgo(login.created_at)}</span>
                    </li>
                ))}
            </ol>
            <Pager page={paged.page} pages={paged.pages} onChange={paged.setPage} />
        </>
    );
}

function SameIp({ penguins }) {
    const paged = usePage(penguins);
    if(penguins.length === 0) {
        return <p className="empty">No other penguins have logged in from the same IP.</p>;
    }

    return (
        <>
            <ol className="same-ip">
                {paged.rows.map((penguin) => (
                    <li key={penguin.id}>
                        <a href={"/admin/players/" + penguin.id}>
                            <Penguin penguin={penguin} size={44} />
                            <span className="player-name">{penguin.username}</span>
                        </a>
                        <span className="mono">{penguin.ips}</span>
                        <span className="muted">last seen {timeAgo(penguin.last_seen)}</span>
                    </li>
                ))}
            </ol>
            <Pager page={paged.page} pages={paged.pages} onChange={paged.setPage} />
        </>
    );
}
