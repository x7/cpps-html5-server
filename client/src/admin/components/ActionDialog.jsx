import { useState } from "react";
import { send } from "../api.js";
import { getHandlePath } from "../reports.js";
import { PenguinHead } from "./Art.jsx";
import Dialog, { DialogButtons } from "./Dialog.jsx";

export default function ActionDialog({ player, report, title, text, label, tone, path, body = {}, message, disabled, onClose, onSaved, children }) {
    const [closesReport, setClosesReport] = useState(true);

    const save = async () => {
        if(!await send(path, body, message)) {
            return;
        }

        onClose();
        onSaved?.();
        if(report != null && closesReport) {
            send(getHandlePath(report.id), null, `${report.total > 1 ? "Reports" : "Report"} on ${player.username} handled`);
        }
    };

    return (
        <Dialog title={title} onClose={onClose} onSubmit={save}>
            <div className="ban-who">
                <PenguinHead penguin={player} size={64} />
                <p>{text}</p>
            </div>
            {children}
            {report != null && <label className="check"><input type="checkbox" checked={closesReport} onChange={(event) => setClosesReport(event.target.checked)} />{report.total > 1 ? `Mark all ${report.total} reports as handled too` : "Mark this report as handled too"}</label>}
            <DialogButtons tone={tone} label={label} disabled={disabled} onClose={onClose} />
        </Dialog>
    );
}

export function Picks({ label, columns, options, value, onChange }) {
    return (
        <fieldset className="field">
            <legend>{label}</legend>
            <div className="picks" style={{ "--columns": columns }}>
                {options.map((option) => (
                    <button key={option.label} type="button" aria-pressed={option === value} onClick={() => onChange(option)}>{option.label}</button>
                ))}
            </div>
        </fieldset>
    );
}

export function NoteField({ value, onChange }) {
    return <label className="field">Note for the log<textarea rows={2} placeholder="Optional, only staff can see it" value={value} maxLength={300} onChange={(event) => onChange(event.target.value)} /></label>;
}
