import { useState } from "react";
import { send } from "../api.js";
import { formatDate, getBanReason, getStaffName, timeAgo } from "../format.js";
import { usePages } from "../hooks/usePages.js";
import { usePolling } from "../hooks/usePolling.js";
import { scrollPage } from "../route.js";
import { ItemIcon } from "./Art.jsx";
import { AskDialog } from "./Dialog.jsx";
import Dropdown from "./Dropdown.jsx";
import Icon from "./Icon.jsx";
import LogList from "./LogList.jsx";
import PagedList from "./PagedList.jsx";
import Pager from "./Pager.jsx";
import PersonRow from "./PersonRow.jsx";
import PlayerChat from "./PlayerChat.jsx";
import { ItemDialog } from "./ProfileDialogs.jsx";
import SearchBox from "./SearchBox.jsx";
import ServerDropdown from "./ServerDropdown.jsx";
import { Empty, Pending } from "./States.jsx";

const ROWS_PER_PAGE = 25;

const ITEM_TYPES = {
    1: "Head", 2: "Face", 3: "Neck", 4: "Body", 5: "Hand",
    6: "Feet", 7: "Pins", 8: "Backgrounds", 9: "Awards", 10: "Colours"
};

function Paged({ list, word, empty, children }) {
    const [page, setPage] = useState(1);
    const pages = Math.max(1, Math.ceil(list.length / ROWS_PER_PAGE));
    const current = Math.min(page, pages);
    const start = (current - 1) * ROWS_PER_PAGE;
    if(list.length === 0) {
        return <Empty title={empty} />;
    }

    return (
        <>
            {children(list.slice(start, start + ROWS_PER_PAGE))}
            <PageEnd word={word} page={current} pages={pages} total={list.length} onChange={setPage} />
        </>
    );
}

function PageEnd({ word, page, pages, total, onChange }) {
    const first = (page - 1) * ROWS_PER_PAGE + 1;

    const change = (next) => {
        onChange(next);
        scrollPage(0);
    };

    return (
        <footer className="list-end">
            <span>{word} {first.toLocaleString()} to {Math.min(total, first + ROWS_PER_PAGE - 1).toLocaleString()} of {total.toLocaleString()}</span>
            <Pager page={page} pages={pages} onChange={change} />
        </footer>
    );
}

export function ChatTab({ player }) {
    const [filters, setFilters] = useState({ server: "", status: "" });
    const chat = usePages("/chat", { username: player.username, ...filters }, 4);

    const change = (field) => (value) => {
        setFilters({ ...filters, [field]: value });
        chat.goToNewest();
    };

    return (
        <>
            <div className="toolbar">
                <label className="check"><input type="checkbox" checked={filters.status !== ""} onChange={(event) => change("status")(event.target.checked ? "flagged" : "")} />Only flagged messages</label>
                <span className="spacer" />
                <ServerDropdown value={filters.server} onChange={change("server")} />
            </div>
            <PagedList list={chat} word="Messages" hasKeys={false} empty={<Empty title={getNoChat(player, filters)} />}>
                {(messages) => <PlayerChat messages={messages} fresh={chat.fresh} />}
            </PagedList>
        </>
    );
}

function getNoChat(player, filters) {
    if(filters.status !== "") {
        return "None of their messages were flagged";
    }

    return `${player.username} hasn't said anything ${filters.server === "" ? "yet" : "on this server"}`;
}

function getBanOutcome(ban) {
    if(ban.revoked_at != null) {
        return `Lifted by ${ban.revoked_by}`;
    }

    if(ban.expires_at == null) {
        return "For good";
    }

    return new Date(ban.expires_at) > new Date() ? `Until ${formatDate(ban.expires_at)}` : `Ended ${formatDate(ban.expires_at)}`;
}

export function RecordTab({ player }) {
    return (
        <>
            {player.bans.length > 0 && (
                <section className="day">
                    <h3>Bans</h3>
                    <Paged list={player.bans} word="Bans">
                        {(rows) => (
                            <ul className="box plain-rows">
                                {rows.map((ban) => (
                                    <li key={ban.id}><b>{getBanReason(ban)}</b><span>{getBanOutcome(ban)}</span><span>By {getStaffName(ban.moderator)}</span><time>{formatDate(ban.created_at)}</time></li>
                                ))}
                            </ul>
                        )}
                    </Paged>
                </section>
            )}
            <Paged list={player.actions} word="Staff actions" empty="Staff have never acted on them">{(rows) => <LogList entries={rows} target={player.username} />}</Paged>
        </>
    );
}

export function LoginsTab({ player, showPrivate }) {
    const [page, setPage] = useState(1);
    const { data: result, failed } = usePolling(`/players/${player.id}/logins?${new URLSearchParams({ page: page, showPrivate: showPrivate })}`, 30);
    if(result == null) {
        return <Pending failed={failed} />;
    }

    if(result.total === 0) {
        return <Empty title="No logins yet" />;
    }

    return (
        <>
            <ul className="box plain-rows">
                {result.logins.map((login) => <li key={login.id}><b>{formatDate(login.created_at)}</b><span>{login.ip}</span><span /><time>{timeAgo(login.created_at)}</time></li>)}
            </ul>
            <PageEnd word="Logins" page={result.page} pages={result.pages} total={result.total} onChange={setPage} />
        </>
    );
}

export function SameIpTab({ penguins }) {
    return (
        <Paged list={penguins} word="Penguins" empty="No other penguins have logged in from the same IP">
            {(rows) => (
                <ul className="box">
                    {rows.map((penguin) => (
                        <li key={penguin.id}>
                            <PersonRow penguin={penguin} href={"/admin/players/" + penguin.id} time={penguin.last_seen}>{penguin.ips !== "" && <span>{penguin.ips}</span>}</PersonRow>
                        </li>
                    ))}
                </ul>
            )}
        </Paged>
    );
}

export function InventoryTab({ player, canEdit }) {
    const [filters, setFilters] = useState({ type: "0", search: "", page: 1 });
    const [open, setOpen] = useState(null);
    const { data: result } = usePolling(`/players/${player.id}/inventory?${new URLSearchParams(filters)}`, 30);
    if(result == null) {
        return null;
    }

    const change = (field) => (value) => setFilters({ ...filters, page: 1, [field]: value });
    const owned = result.counts.reduce((sum, entry) => sum + entry.total, 0);
    const types = [{ key: "0", label: `All ${owned} items` }];
    for(const entry of result.counts) {
        types.push({ key: String(entry.type), label: `${ITEM_TYPES[entry.type] ?? "Other"} (${entry.total})` });
    }

    const remove = async () => {
        if(await send(`/players/${player.id}/inventory/remove`, { itemId: open.id }, `Removed ${open.name}`)) {
            setOpen(null);
        }
    };

    return (
        <>
            <div className="toolbar">
                <SearchBox label="Item name" value={filters.search} onChange={change("search")} />
                <Dropdown label="Item type" options={types} value={filters.type} onChange={change("type")} />
                <span className="spacer" />
                {canEdit && <button className="button" onClick={() => setOpen("give")}><Icon name="gift" />Give an item</button>}
            </div>
            {result.items.length === 0 && <Empty title="No items to show" />}
            <ul className="items">
                {result.items.map((item) => (
                    <li key={item.id}>
                        <ItemIcon id={item.id} size={72} />
                        <b>{item.name || "Unnamed"}</b>
                        <small>{item.id}</small>
                        {canEdit && <button className="icon-button" aria-label={`Remove ${item.name}`} title="Remove" onClick={() => setOpen(item)}><Icon name="x" size={13} /></button>}
                    </li>
                ))}
            </ul>
            {result.total > 0 && <PageEnd word="Items" page={result.page} pages={result.pages} total={result.total} onChange={(page) => setFilters({ ...filters, page: page })} />}

            {open === "give" && <ItemDialog player={player} onClose={() => setOpen(null)} />}
            {open?.id != null && (
                <AskDialog title={`Remove ${open.name}?`} label="Remove item" tone="danger" onClose={() => setOpen(null)} onSave={remove}>
                    {player.username} loses the item, and takes it off if they're wearing it.
                </AskDialog>
            )}
        </>
    );
}
