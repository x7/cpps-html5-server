import { useEffect, useState } from "react";
import { BAN_LENGTHS, BAN_REASONS, getLengthText, suggestBanReason } from "../format.js";
import ActionDialog, { NoteField, Picks } from "./ActionDialog.jsx";

const drafts = {};

function getFirstReason(player, report) {
    const draft = drafts[player.id]?.reason;
    if(draft != null || report == null) {
        return draft ?? null;
    }

    return BAN_REASONS.find((reason) => reason.key === suggestBanReason(report));
}

export default function BanDialog({ player, report, picked, onClose }) {
    const [reason, setReason] = useState(() => getFirstReason(player, report));
    const [length, setLength] = useState(picked ?? drafts[player.id]?.length ?? BAN_LENGTHS[1]);
    const [note, setNote] = useState(drafts[player.id]?.note ?? "");
    const lengthText = getLengthText(length);

    useEffect(() => {
        drafts[player.id] = { reason: reason, length: length, note: note };
    }, [reason, length, note]);

    return (
        <ActionDialog
            player={player}
            report={report}
            title={`Ban ${player.username}`}
            text="They'll be removed from the game and can't log in until the ban ends."
            label={reason == null ? "Pick a reason first" : `Ban ${lengthText}`}
            tone="danger"
            path={`/players/${player.id}/ban`}
            body={{ reason: reason?.key, hours: length.hours, note: note }}
            message={`${player.username} was banned ${lengthText}`}
            disabled={reason == null}
            onClose={onClose}
            onSaved={() => delete drafts[player.id]}
        >
            <Picks label="Reason" columns={2} options={BAN_REASONS} value={reason} onChange={setReason} />
            <Picks label="Length" columns={3} options={BAN_LENGTHS} value={length} onChange={setLength} />
            <NoteField value={note} onChange={setNote} />
        </ActionDialog>
    );
}
