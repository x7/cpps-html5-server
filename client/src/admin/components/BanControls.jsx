import { useState } from "react";
import { request } from "../api.js";
import { BAN_LENGTHS, BAN_REASONS, formatDate, getBanTimeLeft, getReasonLabel } from "../format.js";

export default function BanControls({ player, notify, onChanged }) {
    const [reason, setReason] = useState(null);
    const [length, setLength] = useState(BAN_LENGTHS[1]);
    const [note, setNote] = useState("");
    const [confirming, setConfirming] = useState(false);

    const act = async (path, body, message) => {
        try {
            await request("POST", `/players/${player.id}/${path}`, body);
            notify(message, "good");
            setConfirming(false);
            setNote("");
            onChanged();
        } catch(error) {
            notify(error.message, "bad");
        }
    };

    const ban = () => {
        if(!confirming) {
            setConfirming(true);
            return;
        }

        act("ban", { reason: reason, hours: length.hours, note: note }, `${player.username} banned (${length.label.toLowerCase()})`);
    };

    const pick = (setter, value) => {
        setter(value);
        setConfirming(false);
    };

    return (
        <div className="actions">
            {player.online && (
                <section className="panel">
                    <h3>In game right now</h3>
                    <p className="muted">Sends them the original kick message and closes their connection.</p>
                    <button className="ghost" onClick={() => act("kick", {}, `${player.username} was kicked`)}>Kick from server</button>
                </section>
            )}

            {player.activeBan != null && (
                <section className="panel ban-active">
                    <h3>Banned · {getBanTimeLeft(player.activeBan)}</h3>
                    <p>{getReasonLabel(player.activeBan.reason)}, by {player.activeBan.moderator === "server" ? "the auto filter" : player.activeBan.moderator} on {formatDate(player.activeBan.created_at)}</p>
                    <button className="ghost" onClick={() => act("unban", {}, `${player.username} was unbanned`)}>Lift ban</button>
                </section>
            )}

            <section className="panel">
                <h3>Ban {player.username}</h3>
                <span className="field-label">Reason</span>
                <div className="chips">
                    {BAN_REASONS.map((entry) => (
                        <button key={entry.key} className={reason === entry.key ? "chip on" : "chip"} onClick={() => pick(setReason, entry.key)}>{entry.label}</button>
                    ))}
                </div>
                <span className="field-label">Length</span>
                <div className="chips">
                    {BAN_LENGTHS.map((entry) => (
                        <button key={entry.label} className={length === entry ? "chip on" : "chip"} onClick={() => pick(setLength, entry)}>{entry.label}</button>
                    ))}
                </div>
                <textarea placeholder="Note for the log (optional)" value={note} maxLength={300} onChange={(event) => setNote(event.target.value)} />
                <button className={confirming ? "danger armed" : "danger"} disabled={reason == null} onClick={ban}>
                    {confirming ? `Click again to ban ${player.username}` : "Ban penguin"}
                </button>
            </section>
        </div>
    );
}
