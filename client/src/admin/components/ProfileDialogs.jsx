import { useEffect, useState } from "react";
import { request, send } from "../api.js";
import { ItemIcon } from "./Art.jsx";
import Dialog, { DialogButtons } from "./Dialog.jsx";
import Icon from "./Icon.jsx";
import { STRIPES, StripesBadge } from "./PlayerBits.jsx";

const NOT_A_MEMBER = 0;

export function CoinsDialog({ player, onClose }) {
    const [coins, setCoins] = useState(player.coins);

    const save = async () => {
        const amount = Number(coins);
        if(await send(`/players/${player.id}/coins`, { coins: amount }, `${player.username} now has ${amount.toLocaleString()} coins`)) {
            onClose();
        }
    };

    return (
        <Dialog title="Set coins" onClose={onClose} onSubmit={save}>
            <p>{player.username} has {player.coins.toLocaleString()} coins. They might need to rejoin to see a change in the game.</p>
            <label className="field">New amount<input type="number" min="0" max="1000000000" step="1" value={coins} onChange={(event) => setCoins(event.target.value)} required /></label>
            <DialogButtons label="Save coins" onClose={onClose} />
        </Dialog>
    );
}

export function MembershipDialog({ player, onClose }) {
    const [badge, setBadge] = useState(player.membership === 1 ? player.membership_badge_status : NOT_A_MEMBER);

    const save = async () => {
        const message = badge === NOT_A_MEMBER ? `${player.username} is no longer a member` : `${player.username}'s membership was changed`;
        if(await send(`/players/${player.id}/membership-badge`, { badge: badge }, message)) {
            onClose();
        }
    };

    return (
        <Dialog title="Membership" onClose={onClose} onSubmit={save} wide>
            <p>If {player.username} is online, it changes when they go to another room.</p>
            <div className="stripes">
                <button type="button" aria-pressed={badge === NOT_A_MEMBER} onClick={() => setBadge(NOT_A_MEMBER)}>
                    <Icon name="prohibit" size={44} />
                    Not a member
                </button>
                {STRIPES.map((label, idx) => (
                    <button key={label} type="button" aria-pressed={badge === idx + 1} onClick={() => setBadge(idx + 1)}>
                        <StripesBadge badge={idx + 1} size={64} />
                        {label}
                    </button>
                ))}
            </div>
            <DialogButtons label="Save membership" onClose={onClose} />
        </Dialog>
    );
}

export function ItemDialog({ player, onClose }) {
    const [search, setSearch] = useState("");
    const [results, setResults] = useState([]);
    const [given, setGiven] = useState([]);

    useEffect(() => {
        let stopped = false;
        const timer = setTimeout(async () => {
            const items = await request("GET", `/players/${player.id}/items?search=${encodeURIComponent(search)}`).catch(() => []);
            if(!stopped) {
                setResults(items);
            }
        }, 220);

        return () => {
            stopped = true;
            clearTimeout(timer);
        };
    }, [player.id, search]);

    const give = async (item) => {
        if(await send(`/players/${player.id}/inventory/add`, { itemId: item.id }, `Gave ${player.username} ${item.name}`)) {
            setGiven([...given, item.id]);
        }
    };

    const isOwned = (item) => item.owned || given.includes(item.id);

    return (
        <Dialog title={`Give ${player.username} an item`} onClose={onClose} wide>
            <input type="search" aria-label="Item name or ID" placeholder="Item name or ID" value={search} onChange={(event) => setSearch(event.target.value)} />
            <ul className="give-list">
                {results.map((item) => (
                    <li key={item.id}>
                        <ItemIcon id={item.id} size={40} />
                        <span>{item.name || "Unnamed"}<small>{item.id}</small></span>
                        {isOwned(item) && <small className="owned"><Icon name="check" size={13} />Owned</small>}
                        {!isOwned(item) && <button type="button" className="button small" onClick={() => give(item)}>Give</button>}
                    </li>
                ))}
                {results.length === 0 && <li className="empty">{search === "" ? "Search for any item in the game" : "No items found"}</li>}
            </ul>
        </Dialog>
    );
}
