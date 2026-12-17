import { useCallback, useEffect, useState } from "react";
import { request } from "../api.js";
import { formatDay } from "../format.js";
import { getColorName } from "../components/Art.jsx";
import Icon from "../components/Icon.jsx";
import PlayerActions, { AskDialog } from "../components/PlayerActions.jsx";
import PlayerCard from "../components/PlayerCard.jsx";
import Tabs from "../components/Tabs.jsx";
import { ChatTab, HistoryTab, InventoryTab, LoginsTab, SameIpTab } from "../components/PlayerTabs.jsx";

const TABS = [
    { key: "chat", label: "Chat" },
    { key: "inventory", label: "Inventory" },
    { key: "history", label: "Moderation" },
    { key: "logins", label: "Logins" },
    { key: "sameIp", label: "Same IP" }
];

export default function PlayerPage({ id, moderator, notify }) {
    const [player, setPlayer] = useState(null);
    const [missing, setMissing] = useState(false);
    const [showPrivate, setShowPrivate] = useState(false);
    const [tab, setTab] = useState("chat");

    const load = useCallback(() => {
        request("GET", `/players/${id}?showPrivate=${showPrivate}`).then(setPlayer).catch(() => setMissing(true));
    }, [id, showPrivate]);

    useEffect(() => {
        load();
        const timer = setInterval(load, 4000);

        return () => clearInterval(timer);
    }, [load]);

    if(missing) {
        return <p className="page-note">That penguin doesn't exist. <a href="/admin/players">Back to players</a></p>;
    }

    if(player == null) {
        return <p className="page-note">Loading…</p>;
    }

    const isAdmin = moderator.role === "admin";

    return (
        <div className="open-card">
            <div className="open-card-left">
                <PlayerCard player={player} />
                <section className="window actions-window">
                    <h2>Moderator actions</h2>
                    <PlayerActions player={player} isAdmin={isAdmin} notify={notify} onChanged={load} />
                </section>
            </div>

            <section className="card-page">
                <Facts player={player} showPrivate={showPrivate} onShowPrivate={setShowPrivate} notify={notify} onChanged={load} />
                <Record player={player} />
                <Tabs className="folder-tabs" options={TABS} value={tab} onChange={setTab} />
                <div className="folder">
                    {tab === "chat" && <ChatTab username={player.username} notify={notify} />}
                    {tab === "inventory" && <InventoryTab player={player} canEdit={isAdmin} notify={notify} onChanged={load} />}
                    {tab === "history" && <HistoryTab actions={player.actions} />}
                    {tab === "logins" && <LoginsTab logins={player.logins} />}
                    {tab === "sameIp" && <SameIpTab penguins={player.sameIp} />}
                </div>
            </section>
        </div>
    );
}

function Facts({ player, showPrivate, onShowPrivate, notify, onChanged }) {
    const [verifying, setVerifying] = useState(false);

    const verify = async () => {
        try {
            await request("POST", `/players/${player.id}/verify-email`, {});
            notify(`${player.username}'s email was verified`, "good");
            onChanged();
        } catch(error) {
            notify(error.message, "bad");
        }

        setVerifying(false);
    };

    return (
        <dl className="facts">
            <div className="wide">
                <dt>Email</dt>
                <dd>
                    <span className="email">{player.email_address}</span>
                    {player.email_verified === 1 && <span className="verified">Verified</span>}
                    {player.email_verified !== 1 && <button className="text-button" onClick={() => setVerifying(true)}>Verify</button>}
                </dd>
            </div>
            <div><dt>Last IP</dt><dd>{player.logins[0]?.ip ?? "None yet"}</dd></div>
            <div><dt>Joined</dt><dd>{formatDay(player.created_at)}</dd></div>
            <div><dt>Logins</dt><dd>{player.loginCounts.week} this week, {player.loginCounts.total} in total</dd></div>
            <div><dt>Colour</dt><dd className="capital">{getColorName(player.color)}</dd></div>
            <div><dt>Penguin ID</dt><dd>#{player.id}</dd></div>
            <button className="text-button" onClick={() => onShowPrivate(!showPrivate)}>{showPrivate ? "Hide email and IPs" : "Show email and IPs"}</button>

            {verifying && (
                <AskDialog title="Verify this email?" label="Verify" onClose={() => setVerifying(false)} onSave={verify}>
                    {player.username} will be able to log in without clicking the link in the email.
                </AskDialog>
            )}
        </dl>
    );
}

function Record({ player }) {
    const { bans, warnings, maxWarnings, chatCounts } = player;

    return (
        <div className="record">
            <span className={bans.length > 0 ? "red" : ""}><Icon name="padlock" size={28} /><b>{bans.length}</b>{bans.length === 1 ? "ban" : "bans"}</span>
            <span className={warnings > 0 ? "amber" : ""}><Icon name="megaphone" size={28} /><b>{warnings}</b>of {maxWarnings} warnings</span>
            <span className={chatCounts.flagged > 0 ? "amber" : ""}><Icon name="chat" size={28} /><b>{chatCounts.flagged}</b>of {chatCounts.total.toLocaleString()} messages flagged</span>
        </div>
    );
}
