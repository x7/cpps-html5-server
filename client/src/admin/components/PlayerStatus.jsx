import { timeAgo } from "../format.js";
import Icon from "./Icon.jsx";

export function PlayerFace({ player, size }) {
    if(player.activeBan != null) {
        return <Icon name="skull" size={size} />;
    }

    return <Icon name={player.online ? "online" : "offline"} size={size} />;
}

export function getPlace(player) {
    if(player.online) {
        return [player.room, player.server].filter(Boolean).join(", ") || "Choosing a server";
    }

    const lastLogin = player.last_login ?? player.logins?.[0]?.created_at;

    return lastLogin == null ? "Never logged in" : `Seen ${timeAgo(lastLogin)}`;
}
