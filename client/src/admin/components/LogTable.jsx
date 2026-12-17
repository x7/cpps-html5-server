import { useState } from "react";
import { clock, formatDate, getActionIcon, getActionTone, groupByDay, readableDetails } from "../format.js";
import Icon from "./Icon.jsx";

export default function LogTable({ entries, hidePenguin, fresh }) {
    const [open, setOpen] = useState(null);

    return (
        <table className="log">
            <thead>
                <tr><th /><th>Action</th>{!hidePenguin && <th>Penguin</th>}<th>Details</th><th>By</th><th className="right">Time</th></tr>
            </thead>
            {groupByDay(entries).map((group) => (
                <tbody key={group.label}>
                    <tr className="day"><th colSpan={6}>{group.label}</th></tr>
                    {group.entries.map((entry) => (
                        <tr key={entry.id} className={"entry" + (open === entry.id ? " open" : "") + (fresh?.has(entry.id) ? " fresh" : "")} onClick={() => setOpen(open === entry.id ? null : entry.id)}>
                            <td className={"mark " + getActionTone(entry.action)}><Icon name={getActionIcon(entry.action)} size={28} /></td>
                            <td><b className="capital">{entry.action}</b></td>
                            {!hidePenguin && <td><Target entry={entry} /></td>}
                            <td className="details">{readableDetails(entry.details)}</td>
                            <td><Staff name={entry.moderator} /></td>
                            <td className="right"><time>{open === entry.id ? formatDate(entry.created_at) : clock(entry.created_at)}</time></td>
                        </tr>
                    ))}
                </tbody>
            ))}
        </table>
    );
}

function Target({ entry }) {
    if(entry.target_id == null) {
        return <b>{entry.target}</b>;
    }

    return <a className="link" href={"/admin/players/" + entry.target_id}>{entry.target}</a>;
}

function Staff({ name }) {
    if(name === "server") {
        return <span className="auto"><Icon name="skull" size={18} />Auto filter</span>;
    }

    return name;
}
