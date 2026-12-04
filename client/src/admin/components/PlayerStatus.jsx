import { getBanTimeLeft } from "../format.js";

export default function PlayerStatus({ player }) {
    if(player.activeBan != null) {
        return <span className="pill pill-ban">Banned · {getBanTimeLeft(player.activeBan)}</span>;
    }

    if(player.online) {
        return <span className="pill pill-online">{player.room ?? "Online"}</span>;
    }

    return <span className="pill">Offline</span>;
}
