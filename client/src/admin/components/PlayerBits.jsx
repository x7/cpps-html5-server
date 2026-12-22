import { countOf, getBanTimeLeft, timeAgo } from "../format.js";
import { Penguin, StandingPenguin } from "./Art.jsx";

const BADGES = import.meta.glob("../art/member*.webp", { eager: true, import: "default" });

export const STRIPES = ["No stripes", "1 stripe", "2 stripes", "3 stripes", "Star"];

export function StripesBadge({ badge, size }) {
    return <img className="stripes-badge" src={BADGES[`../art/member${badge}.webp`]} style={{ height: size }} alt="" />;
}

function getPlace(player) {
    if(player.online) {
        return [player.room, player.server].filter(Boolean).join(", ") || "Choosing a server";
    }

    const lastLogin = player.last_login ?? player.logins?.[0]?.created_at;

    return lastLogin == null ? "Never logged in" : `Seen ${timeAgo(lastLogin)}`;
}

export function Place({ player }) {
    return <span className={player.online ? "place online" : "place"}>{getPlace(player)}</span>;
}

function getLeft(limit) {
    const left = getBanTimeLeft(limit);

    return left === "for good" ? " for good" : `, ${left}`;
}

export function PlayerFlag({ player }) {
    if(player.activeBan != null) {
        return <span className="flag bad">Banned{getLeft(player.activeBan)}</span>;
    }

    if(player.activeMute != null) {
        return <span className="flag warn">Muted{getLeft(player.activeMute)}</span>;
    }

    if(player.warnings > 0) {
        return <span className="flag warn">{countOf(player.warnings, "warning")}</span>;
    }

    if(player.email_verified === 0) {
        return <span className="flag">Email not verified</span>;
    }

    return null;
}

export function PlayerPhoto({ penguin, hasBackground, size = 270 }) {
    const Art = hasBackground ? Penguin : StandingPenguin;

    return <span className="photo"><Art penguin={penguin} size={size} fill /></span>;
}

export function PlayerLink({ id, name }) {
    if(id == null) {
        return <b>{name}</b>;
    }

    return <a className="player-link" href={"/admin/players/" + id}>{name}</a>;
}
