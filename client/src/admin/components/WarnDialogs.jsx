import { useState } from "react";
import { BAN_LENGTHS, getLengthText } from "../format.js";
import ActionDialog, { NoteField, Picks } from "./ActionDialog.jsx";

export function WarnDialog({ player, report, onClose }) {
    const [note, setNote] = useState("");
    const { id, username, warnings, maxWarnings } = player;

    return (
        <ActionDialog
            player={player}
            report={report}
            title={`Warn ${username}`}
            text={`They'll see a warning in the game right away. This is warning ${warnings + 1} of ${maxWarnings}.`}
            label="Send warning"
            path={`/players/${id}/warn`}
            body={{ note: note }}
            message={`${username} was warned`}
            onClose={onClose}
        >
            <NoteField value={note} onChange={setNote} />
        </ActionDialog>
    );
}

export function MuteDialog({ player, report, onClose }) {
    const [length, setLength] = useState(BAN_LENGTHS[1]);
    const [note, setNote] = useState("");
    const lengthText = getLengthText(length);

    return (
        <ActionDialog
            player={player}
            report={report}
            title={`Mute ${player.username}`}
            text="They can keep playing and use emotes, but nobody will see what they type."
            label={`Mute ${lengthText}`}
            path={`/players/${player.id}/mute`}
            body={{ hours: length.hours, note: note }}
            message={`${player.username} was muted ${lengthText}`}
            onClose={onClose}
        >
            <Picks label="Length" columns={3} options={BAN_LENGTHS} value={length} onChange={setLength} />
            <NoteField value={note} onChange={setNote} />
        </ActionDialog>
    );
}
