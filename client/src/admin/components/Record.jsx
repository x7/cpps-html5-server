import { countOf } from "../format.js";
import ActionHistory from "./ActionHistory.jsx";
import PersonRow from "./PersonRow.jsx";

const SHOWN_ACTIONS = 6;
const SHOWN_PENGUINS = 5;

export default function Record({ player, hasActions }) {
    const { bans, warnings, maxWarnings, chatCounts, actions, sameIp } = player;

    return (
        <aside className="record">
            <h3>Record</h3>
            <dl>
                <div><dt>Bans</dt><dd className={bans.length > 0 ? "bad" : ""}>{bans.length}</dd></div>
                <div><dt>Chat warnings</dt><dd className={warnings > 0 ? "bad" : ""}>{warnings} of {maxWarnings}</dd></div>
                <div><dt>Flagged messages</dt><dd className={chatCounts.flagged > 0 ? "bad" : ""}>{chatCounts.flagged.toLocaleString()} of {chatCounts.total.toLocaleString()}</dd></div>
            </dl>
            {hasActions && <h3>{actions.length === 0 ? "No staff actions yet" : "Staff actions"}</h3>}
            {hasActions && <ActionHistory actions={actions.slice(0, SHOWN_ACTIONS)} />}
            {sameIp.length > 0 && <h3>{countOf(sameIp.length, "other penguin")} on this IP</h3>}
            {sameIp.slice(0, SHOWN_PENGUINS).map((penguin) => <PersonRow key={penguin.id} penguin={penguin} href={"/admin/players/" + penguin.id} time={penguin.last_seen} />)}
        </aside>
    );
}
