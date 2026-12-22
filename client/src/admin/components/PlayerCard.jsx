import { usePolling } from "../hooks/usePolling.js";
import { Panel } from "./Frames.jsx";
import Icon from "./Icon.jsx";
import PlayerActions from "./PlayerActions.jsx";
import { Place, PlayerFlag, PlayerPhoto } from "./PlayerBits.jsx";
import Record from "./Record.jsx";
import { Pending } from "./States.jsx";

export default function PlayerCard({ penguin, report, decision, onClose }) {
    const { data: player, failed } = usePolling(`/players/${penguin.id}`, 10);

    return (
        <Panel className="player-card" aria-label={penguin.username}>
            <PlayerPhoto penguin={player ?? penguin} />
            {onClose != null && <button className="icon-button close" aria-label="Close" onClick={onClose}><Icon name="x" /></button>}
            <div className="player-body">
                <h2><a href={"/admin/players/" + penguin.id}>{penguin.username}</a></h2>
                <p className="lead">{player != null && <><Place player={player} /> <PlayerFlag player={player} /></>}</p>
                <div className="actions">
                    {decision}
                    {player != null && <PlayerActions player={player} report={report} />}
                </div>
                {player == null && <Pending failed={failed} />}
                {player != null && <Record player={player} hasActions />}
            </div>
        </Panel>
    );
}
