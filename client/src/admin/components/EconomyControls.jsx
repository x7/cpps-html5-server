import { useEffect, useState } from "react";
import { request } from "../api.js";
import { ItemIcon } from "./Art.jsx";

export default function EconomyControls({ player, notify, onCoinsChanged, onInventoryChanged }) {
    const [coins, setCoins] = useState("");
    const [search, setSearch] = useState("");
    const [results, setResults] = useState(null);
    const [stamp, setStamp] = useState(0);

    useEffect(() => {
        const query = search.trim();
        if(query === "") {
            setResults(null);
            return;
        }

        const timer = setTimeout(() => {
            request("GET", `/players/${player.id}/items?search=${encodeURIComponent(query)}`)
                .then(setResults)
                .catch((error) => notify(error.message, "bad"));
        }, 250);

        return () => clearTimeout(timer);
    }, [player.id, search, stamp, notify]);

    const saveCoins = async () => {
        const value = Number(coins);
        if(coins.trim() === "" || !Number.isInteger(value)) {
            notify("Enter a whole number of coins", "bad");
            return;
        }

        try {
            await request("POST", `/players/${player.id}/coins`, { coins: value });
            notify(`${player.username} now has ${value.toLocaleString()} coins`, "good");
            setCoins("");
            onCoinsChanged();
        } catch(error) {
            notify(error.message, "bad");
        }
    };

    const give = async (item) => {
        try {
            await request("POST", `/players/${player.id}/inventory/add`, { itemId: item.id });
            notify(`Gave ${player.username} ${item.name}`, "good");
            setStamp((value) => value + 1);
            onInventoryChanged();
        } catch(error) {
            notify(error.message, "bad");
        }
    };

    return (
        <>
            <section className="panel">
                <h3>Coins</h3>
                <p className="muted">They have {player.coins.toLocaleString()} right now. They might need to rejoin to see a change in game.</p>
                <div className="coin-form">
                    <input type="number" min="0" placeholder={String(player.coins)} value={coins} onChange={(event) => setCoins(event.target.value)} onKeyDown={(event) => event.key === "Enter" && saveCoins()} />
                    <button className="ghost" onClick={saveCoins}>Set coins</button>
                </div>
            </section>

            <section className="panel">
                <h3>Give an item</h3>
                <input className="search give-search" placeholder="Item name or id" value={search} onChange={(event) => setSearch(event.target.value)} />

                {results != null && results.length === 0 && <p className="muted">No items found.</p>}

                {results != null && results.length > 0 && (
                    <ul className="give-list">
                        {results.map((item) => (
                            <li key={item.id}>
                                <ItemIcon id={item.id} size={36} />
                                <span className="give-name">
                                    {item.name || "Unnamed"}
                                    <span className="mono">#{item.id}</span>
                                </span>
                                {item.owned && <span className="muted">Owned</span>}
                                {!item.owned && <button className="mini" onClick={() => give(item)}>Give</button>}
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </>
    );
}
