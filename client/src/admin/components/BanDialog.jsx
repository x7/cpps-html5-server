import { useState } from "react";
import { BAN_LENGTHS, BAN_REASONS } from "../format.js";
import { PenguinHead } from "./Art.jsx";
import Dialog from "./Dialog.jsx";

export default function BanDialog({ player, onClose, onSave }) {
    const [reason, setReason] = useState(null);
    const [length, setLength] = useState(BAN_LENGTHS[1]);
    const [note, setNote] = useState("");
    const [sure, setSure] = useState(false);

    if(sure) {
        const ban = () => onSave("ban", { reason: reason.key, hours: length.hours, note: note }, `${player.username} was banned`);

        return (
            <Dialog title={`Ban ${player.username}?`} warning onClose={onClose}>
                <div className="ban-summary">
                    <PenguinHead penguin={player} size={92} />
                    <dl>
                        <dt>Reason</dt><dd>{reason.label}</dd>
                        <dt>Length</dt><dd>{length.label}</dd>
                        {note !== "" && <><dt>Note</dt><dd>{note}</dd></>}
                    </dl>
                </div>
                <p>They'll be removed from the game and can't log in until the ban ends.</p>
                <div className="buttons">
                    <button className="button" onClick={() => setSure(false)}>Back</button>
                    <button className="button white" autoFocus onClick={ban}>Ban {player.username}</button>
                </div>
            </Dialog>
        );
    }

    return (
        <Dialog title={`Ban ${player.username}`} warning onClose={onClose}>
            <h3>Reason</h3>
            <Picks options={BAN_REASONS} value={reason} onChange={setReason} />
            <h3>Length</h3>
            <Picks options={BAN_LENGTHS} value={length} onChange={setLength} />
            <h3>Note for the log</h3>
            <textarea rows={2} placeholder="Optional" value={note} maxLength={300} onChange={(event) => setNote(event.target.value)} />
            <div className="buttons">
                <button className="button" onClick={onClose}>Cancel</button>
                <button className="button white" disabled={reason == null} onClick={() => setSure(true)}>Continue</button>
            </div>
        </Dialog>
    );
}

function Picks({ options, value, onChange }) {
    return (
        <div className="picks">
            {options.map((option) => (
                <button key={option.label} className={option === value ? "on" : ""} onClick={() => onChange(option)}>{option.label}</button>
            ))}
        </div>
    );
}
