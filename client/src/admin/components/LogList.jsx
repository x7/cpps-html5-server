import { clock, describeAction, formatDate, getStaffName, readableDetails } from "../format.js";
import { PenguinHead } from "./Art.jsx";
import DayBox from "./DayBox.jsx";
import Icon from "./Icon.jsx";
import { PlayerLink } from "./PlayerBits.jsx";

const WITHOUT_TARGET = ["login", "change password"];

export default function LogList({ entries, fresh, target }) {
    return (
        <DayBox entries={entries} className="log">
            {(entry) => (
                <li key={entry.id} className={fresh?.has(entry.id) ? "entry fresh" : "entry"}>
                    <EntryArt entry={entry} />
                    <div>
                        <p><Sentence entry={entry} target={entry.target ?? target} /></p>
                        {entry.details !== "" && <p className="details">{readableDetails(entry.details)}</p>}
                    </div>
                    <time title={formatDate(entry.created_at)}>{clock(entry.created_at)}</time>
                </li>
            )}
        </DayBox>
    );
}

function EntryArt({ entry }) {
    const { icon, tone } = describeAction(entry.action);
    const hasPenguin = entry.color != null;

    return (
        <span className={hasPenguin ? "entry-art" : "entry-art plain"}>
            {hasPenguin && <PenguinHead penguin={entry} size={40} />}
            <span className={"mark " + (tone ?? "")}><Icon name={icon} size={hasPenguin ? 12 : 18} /></span>
        </span>
    );
}

function Sentence({ entry, target }) {
    const { text, after, isStaff } = describeAction(entry.action);
    const staff = <b>{getStaffName(entry.moderator)}</b>;
    if(isStaff) {
        return <>{staff} {text} <b>{target}</b> {after}</>;
    }

    return <>{staff} {text} {!WITHOUT_TARGET.includes(entry.action) && <PlayerLink id={entry.target_id} name={target} />}</>;
}
