import { useCallback, useEffect, useState } from "react";
import { request } from "../api.js";
import { clock, formatDate, groupByDay, readableDetails, timeAgo } from "../format.js";
import { Penguin, getColorName } from "../components/Art.jsx";
import { ActionTag, ChatTag, Who } from "../components/Tags.jsx";
import PlayerStatus from "../components/PlayerStatus.jsx";
import BanControls from "../components/BanControls.jsx";

const TABS = [
    { key: "chat", label: "Chat" },
    { key: "history", label: "Moderation history" },
    { key: "logins", label: "Logins" },
    { key: "sameIp", label: "Same IP" }
];

export default function PlayerPage({ id, notify }) {
    const [player, setPlayer] = useState(null);
    const [missing, setMissing] = useState(false);
    const [tab, setTab] = useState("chat");
    const [flaggedOnly, setFlaggedOnly] = useState(false);

    const load = useCallback(() => {
        request("GET", "/players/" + id).then(setPlayer).catch(() => setMissing(true));
    }, [id]);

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

    const lastLogin = player.logins.length > 0 ? player.logins[0].created_at : null;
    const chat = player.chat.filter((message) => !flaggedOnly || message.status !== "sent");

    return (
        <div className="player-page">
            <a className="back" href="/admin/players">Players</a>

            <section className="hero">
                <div className="hero-card">
                    <Penguin color={player.color} size={230} />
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
                        <div><dt>Room</dt><dd>{player.room ?? "Not in game"}</dd></div>
                        <div><dt>Last IP</dt><dd className="mono">{player.logins.length > 0 ? player.logins[0].ip : "None yet"}</dd></div>
                    </dl>

                    <div className="stats">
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
                    {tab === "history" && <History player={player} />}
                    {tab === "logins" && <Logins logins={player.logins} />}
                    {tab === "sameIp" && <SameIp penguins={player.sameIp} />}
                </section>

                <BanControls player={player} notify={notify} onChanged={load} />
            </div>
        </div>
    );
}

function ChatHistory({ messages }) {
    if(messages.length === 0) {
        return <p className="empty">No messages to show.</p>;
    }

    return (
        <div className="day-groups">
            {groupByDay(messages).map((group) => (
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
    );
}

function History({ player }) {
    if(player.actions.length === 0) {
        return <p className="empty">Nothing on record. A clean penguin.</p>;
    }

    return (
        <ol className="timeline">
            {player.actions.map((entry) => (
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
    );
}

function Logins({ logins }) {
    if(logins.length === 0) {
        return <p className="empty">No logins recorded yet.</p>;
    }

    return (
        <ol className="login-list">
            {logins.map((login) => (
                <li key={login.id}>
                    <span>{formatDate(login.created_at)}</span>
                    <span className="mono">{login.ip}</span>
                    <span className="muted">{timeAgo(login.created_at)}</span>
                </li>
            ))}
        </ol>
    );
}

function SameIp({ penguins }) {
    if(penguins.length === 0) {
        return <p className="empty">No other penguins have logged in from the same IP.</p>;
    }

    return (
        <ol className="same-ip">
            {penguins.map((penguin) => (
                <li key={penguin.id}>
                    <a href={"/admin/players/" + penguin.id}>
                        <Penguin color={penguin.color} size={44} />
                        <span className="player-name">{penguin.username}</span>
                    </a>
                    <span className="mono">{penguin.ips}</span>
                    <span className="muted">last seen {timeAgo(penguin.last_seen)}</span>
                </li>
            ))}
        </ol>
    );
}
