import { useEffect, useState } from "react";
import { request } from "../api.js";

const TILES = [
    { key: "players", label: "Penguins", link: null },
    { key: "online", label: "Online now", link: "/admin/online" },
    { key: "active_bans", label: "Banned right now", link: "/admin/log" },
    { key: "messages_today", label: "Messages, last 24h", link: "/admin/chat" },
    { key: "flagged_today", label: "Flagged, last 24h", link: "/admin/chat", alert: true }
];

export default function Overview() {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const load = () => request("GET", "/stats").then(setStats).catch(() => null);
        load();
        const timer = setInterval(load, 15000);

        return () => clearInterval(timer);
    }, []);

    if(stats == null) {
        return null;
    }

    return (
        <div className="overview">
            {TILES.map((tile) => {
                const value = stats[tile.key];
                const className = tile.alert && value > 0 ? "stat bad" : "stat";

                return (
                    <a key={tile.key} className={className} href={tile.link ?? undefined}>
                        <span className="stat-value">{value}</span>
                        <span className="stat-label">{tile.label}</span>
                    </a>
                );
            })}
        </div>
    );
}
