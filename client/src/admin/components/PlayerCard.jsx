import { Penguin } from "./Art.jsx";
import Icon from "./Icon.jsx";
import { PlayerFace, getPlace } from "./PlayerStatus.jsx";

export default function PlayerCard({ player }) {
    return (
        <div className="card">
            <Icon name="card" className="card-art" />
            <MemberBadge player={player} size={88} />
            <h1>{player.username}</h1>
            <Penguin penguin={player} size={343} />
            <p className="card-coins"><Icon name="coin" size={30} /><b>{player.coins.toLocaleString()}</b> coins</p>
            <p className="card-place"><PlayerFace player={player} size={30} />{getPlace(player)}</p>
        </div>
    );
}

function MemberBadge({ player, size }) {
    const badge = player.membership === 1 ? player.membership_badge_status : 0;

    return <Icon name={"member" + badge} size={size} className="card-badge" />;
}

export function MiniCard({ player }) {
    return (
        <a className="mini-card" href={"/admin/players/" + player.id}>
            <MemberBadge player={player} size={50} />
            <span className="mini-name">{player.username}</span>
            <span className="mini-photo"><Penguin penguin={player} size={176} /><PlayerFlag player={player} /></span>
            <span className="mini-foot"><PlayerFace player={player} size={24} /><span className="mini-place">{getPlace(player)}</span><span>#{player.id}</span></span>
        </a>
    );
}

export function PlayerFlag({ player }) {
    if(player.activeBan != null) {
        return <span className="flag red">Banned</span>;
    }

    if(player.warnings > 0) {
        return <span className="flag">{player.warnings} {player.warnings === 1 ? "warning" : "warnings"}</span>;
    }

    if(player.email_verified === 0) {
        return <span className="flag dark">Email not verified</span>;
    }

    return null;
}
