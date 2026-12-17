import { useEffect, useState } from "react";
import { request } from "../api.js";
import { ItemIcon } from "./Art.jsx";
import Dialog from "./Dialog.jsx";
import Icon from "./Icon.jsx";

const STRIPES = ["None", "1 stripe", "2 stripes", "3 stripes", "3 stripes and star"];

export function CoinsDialog({ player, onClose, onSave }) {
    const [coins, setCoins] = useState(player.coins);

    const save = (event) => {
        event.preventDefault();
        onSave("coins", { coins: Number(coins) }, `${player.username} now has ${Number(coins).toLocaleString()} coins`);
    };

    return (
        <Dialog title="Set coins" onClose={onClose}>
            <form onSubmit={save}>
                <p>{player.username} has {player.coins.toLocaleString()} coins. They might need to rejoin to see a change in game.</p>
                <input type="number" min="0" max="1000000000" step="1" value={coins} onChange={(event) => setCoins(event.target.value)} autoFocus required />
                <div className="buttons">
                    <button type="button" className="button" onClick={onClose}>Cancel</button>
                    <button className="button gold">Save</button>
                </div>
            </form>
        </Dialog>
    );
}

export function StripesDialog({ player, onClose, onSave }) {
    const pick = (badge) => onSave("membership-badge", { badge: badge }, `${player.username}'s stripes were changed`);

    return (
        <Dialog title="Membership stripes" onClose={onClose}>
            <p>They show on the player card. If {player.username} is online, they change in the next room.</p>
            {player.membership !== 1 && <p>They aren't a member, so the stripes stay hidden.</p>}
            <div className="stripes">
                {STRIPES.map((label, idx) => (
                    <button key={label} className={player.membership_badge_status === idx + 1 ? "on" : ""} onClick={() => pick(idx + 1)}>
                        <Icon name={"member" + (idx + 1)} size={74} />
                        {label}
                    </button>
                ))}
            </div>
            <div className="buttons"><button className="button" onClick={onClose}>Cancel</button></div>
        </Dialog>
    );
}

export function ItemDialog({ player, onClose, onGive }) {
    const [search, setSearch] = useState("");
    const [results, setResults] = useState([]);
    const [given, setGiven] = useState([]);

    useEffect(() => {
        const timer = setTimeout(() => {
            request("GET", `/players/${player.id}/items?search=${encodeURIComponent(search)}`).then(setResults).catch(() => setResults([]));
        }, 250);

        return () => clearTimeout(timer);
    }, [player.id, search]);

    const give = async (item) => {
        if(await onGive(item)) {
            setGiven([...given, item.id]);
        }
    };

    return (
        <Dialog title="Give an item" onClose={onClose}>
            <input type="search" placeholder="Item name or ID" value={search} onChange={(event) => setSearch(event.target.value)} autoFocus />
            <ul className="give-list">
                {results.map((item) => (
                    <li key={item.id}>
                        <ItemIcon id={item.id} size={40} />
                        <span>{item.name || "Unnamed"} <small>#{item.id}</small></span>
                        {(item.owned || given.includes(item.id)) && <small>Owned</small>}
                        {!item.owned && !given.includes(item.id) && <button onClick={() => give(item)}>Give</button>}
                    </li>
                ))}
                {search !== "" && results.length === 0 && <li>No items found.</li>}
            </ul>
            <div className="buttons"><button className="button" onClick={onClose}>Done</button></div>
        </Dialog>
    );
}
