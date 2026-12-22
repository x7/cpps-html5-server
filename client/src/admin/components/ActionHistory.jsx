import { clock, describeAction, formatDate, getStaffName, groupByDay, readableDetails } from "../format.js";
import Icon from "./Icon.jsx";

export default function ActionHistory({ actions }) {
    return groupByDay(actions).map((group) => (
        <section key={group.label} className="history">
            <h4>{group.label}</h4>
            <ol>
                {group.entries.map((entry) => <Action key={entry.id} entry={entry} />)}
            </ol>
        </section>
    ));
}

function Action({ entry }) {
    const { done, icon, tone } = describeAction(entry.action);

    return (
        <li>
            <span className={"mark " + (tone ?? "")}><Icon name={icon} size={18} /></span>
            <p>{done} by {getStaffName(entry.moderator)}</p>
            <time title={formatDate(entry.created_at)}>{clock(entry.created_at)}</time>
            {entry.details !== "" && <p className="details">{readableDetails(entry.details)}</p>}
        </li>
    );
}
