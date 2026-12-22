import { useState } from "react";
import { send } from "../api.js";
import { formatDate, formatDay, getBanReason, getBanTimeLeft, getStaffName } from "../format.js";
import { usePolling } from "../hooks/usePolling.js";
import { scrollPage } from "../route.js";
import { AskDialog } from "./Dialog.jsx";
import { Panel } from "./Frames.jsx";
import Icon from "./Icon.jsx";
import PlayerActions from "./PlayerActions.jsx";
import { Place, PlayerPhoto, STRIPES, StripesBadge } from "./PlayerBits.jsx";
import { CoinsDialog, MembershipDialog } from "./ProfileDialogs.jsx";
import { ChatTab, InventoryTab, LoginsTab, RecordTab, SameIpTab } from "./ProfileTabs.jsx";
import { Pending } from "./States.jsx";
import Tabs from "./Tabs.jsx";

export default function Profile({ id, seed, isAdmin, before, after }) {
    const [showPrivate, setShowPrivate] = useState(false);
    const [tab, setTab] = useState("chat");
    const { data, failed } = usePolling(`/players/${id}?showPrivate=${showPrivate}`, 4);
    const player = data ?? seed;

    const openTab = (next) => {
        setTab(next);
        scrollPage(0);
    };

    if(player == null) {
        return <Pending failed={failed} />;
    }

    return (
        <article className="screen columns profile">
            <Panel className="player-card">
                <header className="player-top">
                    <PlayerPhoto penguin={player} size={150} hasBackground />
                    <div>
                        <h1>{player.username}</h1>
                        <Place player={player} />
                        {data != null && <p>Joined {formatDay(data.created_at)}</p>}
                    </div>
                </header>
                <div className="player-body">
                    <div className="actions">{data != null && <PlayerActions player={data} />}</div>
                    {data != null && <Facts player={data} isAdmin={isAdmin} showPrivate={showPrivate} onShowPrivate={() => setShowPrivate(!showPrivate)} />}
                </div>
            </Panel>
            <section className="panel details">
                <header>
                    {data != null && <Tabs label="Player details" className="tabs side-tabs" options={getTabs(data)} value={tab} onChange={openTab} />}
                    <nav className="profile-nav" aria-label="Players">
                        <Neighbour player={before} label="Previous player" icon="caret-left" />
                        <Neighbour player={after} label="Next player" icon="caret-right" />
                        <a className="button" href="/admin/players">All players</a>
                    </nav>
                </header>
                <div className="sheet">
                    {player.activeBan != null && <LimitStrip limit={player.activeBan} word="Banned" icon="prohibit" className="banned" reason={getBanReason(player.activeBan) + ". "} />}
                    {player.activeMute != null && <LimitStrip limit={player.activeMute} word="Muted" icon="chat-slash" className="muted" />}
                    {data != null && <TabContent tab={tab} player={data} isAdmin={isAdmin} showPrivate={showPrivate} />}
                </div>
            </section>
        </article>
    );
}

function Neighbour({ player, label, icon }) {
    if(player == null) {
        return <button className="icon-button" aria-label={label} disabled><Icon name={icon} /></button>;
    }

    return <a className="icon-button" href={"/admin/players/" + player.id} aria-label={label} title={player.username}><Icon name={icon} /></a>;
}

function TabContent({ tab, player, isAdmin, showPrivate }) {
    const tabs = {
        chat: <ChatTab player={player} />,
        record: <RecordTab player={player} />,
        inventory: <InventoryTab player={player} canEdit={isAdmin} />,
        logins: <LoginsTab player={player} showPrivate={showPrivate} />,
        sameIp: <SameIpTab penguins={player.sameIp} />
    };

    return tabs[tab];
}

function getTabs(player) {
    return [
        { key: "chat", label: "Chat", count: player.chatCounts.total },
        { key: "record", label: "Record", count: player.actions.length },
        { key: "inventory", label: "Inventory" },
        { key: "logins", label: "Logins", count: player.loginCounts.total },
        { key: "sameIp", label: "Same IP", count: player.sameIp.length }
    ];
}

function LimitStrip({ limit, word, icon, className, reason }) {
    return (
        <div className={"limit-strip " + className}>
            <Icon name={icon} size={20} />
            <p><b>{word} {limit.expires_at == null ? "for good" : `until ${formatDate(limit.expires_at)}`}</b>{reason}By {getStaffName(limit.moderator)} on {formatDate(limit.created_at)}</p>
            {limit.expires_at != null && <span>{getBanTimeLeft(limit)}</span>}
        </div>
    );
}

function Facts({ player, isAdmin, showPrivate, onShowPrivate }) {
    const [open, setOpen] = useState(null);
    const { id, username, warnings, maxWarnings } = player;
    const close = () => setOpen(null);
    const isMember = player.membership === 1;
    const eye = <button className="icon-button" aria-label={showPrivate ? "Hide email and IPs" : "Show email and IPs"} title={showPrivate ? "Hide email and IPs" : "Show email and IPs"} onClick={onShowPrivate}><Icon name={showPrivate ? "eye-slash" : "eye"} /></button>;

    const save = async (path, message) => {
        if(await send(`/players/${id}/${path}`, {}, message)) {
            close();
        }
    };

    return (
        <dl className="facts">
            <Fact label="Player ID">P{id}</Fact>
            <Fact label="Coins" action={isAdmin && <EditButton label="Edit" onClick={() => setOpen("coins")} />}>
                {player.coins.toLocaleString()}
            </Fact>
            <Fact label="Membership" action={isAdmin && <EditButton label="Change" onClick={() => setOpen("membership")} />}>
                {isMember && <StripesBadge badge={player.membership_badge_status} size={32} />}
                {isMember ? STRIPES[player.membership_badge_status - 1] : "Not a member"}
            </Fact>
            <Fact label="Chat warnings" action={warnings > 0 && <EditButton label="Reset" onClick={() => setOpen("warnings")} />}>
                <span className="pips" aria-hidden="true">{Array.from({ length: maxWarnings }, (unused, idx) => <i key={idx} className={idx < warnings ? "on" : ""} />)}</span>
                {warnings} of {maxWarnings}
            </Fact>
            <Fact label="Email" action={eye}>
                <span className="email">{player.email_address}</span>
                {player.email_verified === 1 && <span className="verified"><Icon name="check" size={13} />Verified</span>}
                {player.email_verified !== 1 && <EditButton label="Verify" onClick={() => setOpen("email")} />}
            </Fact>
            <Fact label="Last IP" action={eye}>{player.logins[0]?.ip ?? "None yet"}</Fact>
            <Fact label="Logins">{player.loginCounts.week} this week, {player.loginCounts.total.toLocaleString()} in total</Fact>

            {open === "coins" && <CoinsDialog player={player} onClose={close} />}
            {open === "membership" && <MembershipDialog player={player} onClose={close} />}
            {open === "warnings" && (
                <AskDialog title="Reset chat warnings?" label="Reset warnings" onClose={close} onSave={() => save("warnings/reset", `${username}'s warnings were reset`)}>
                    {username} has {warnings} of {maxWarnings}. This puts it back to 0.
                </AskDialog>
            )}
            {open === "email" && (
                <AskDialog title="Verify this email?" label="Verify email" onClose={close} onSave={() => save("verify-email", `${username}'s email was verified`)}>
                    {username} will be able to log in without clicking the link in the email.
                </AskDialog>
            )}
        </dl>
    );
}

function Fact({ label, action, children }) {
    return (
        <div>
            <dt>{label}</dt>
            <dd>{children}</dd>
            {action}
        </div>
    );
}

function EditButton({ label, onClick }) {
    return <button className="text-button" onClick={onClick}>{label}</button>;
}
