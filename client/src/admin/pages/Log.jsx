import { useState } from "react";
import { LOG_ACTIONS, clock, formatDate, groupByDay, readableDetails } from "../format.js";
import { useFeed, Chips } from "../components/Feed.jsx";
import { ActionTag, Who } from "../components/Tags.jsx";
import PageHead from "../components/PageHead.jsx";

export default function Log({ notify }) {
    const [action, setAction] = useState("");
    const [search, setSearch] = useState("");
    const feed = useFeed("/log", { action: action, search: search }, notify, 20);

    return (
        <>
            <PageHead title="Action log" detail="Everything staff and the auto filter have done">
                <input className="search" placeholder="Search names or notes" value={search} onChange={(event) => setSearch(event.target.value)} />
            </PageHead>

            <Chips options={LOG_ACTIONS} value={action} onChange={setAction} />

            {feed.entries != null && feed.entries.length === 0 && <div className="empty">Nothing logged here yet.</div>}

            <div className="day-groups feed">
                {groupByDay(feed.entries ?? []).map((group) => (
                    <section key={group.label}>
                        <h4 className="day">{group.label}</h4>
                        <ol className="log">
                            {group.entries.map((entry) => (
                                <li key={entry.id} className={"edge-" + entry.action.replace(/ /g, "-") + (feed.fresh.has(entry.id) ? " fresh" : "")}>
                                    <time title={formatDate(entry.created_at)}>{clock(entry.created_at)}</time>
                                    <Who name={entry.moderator} />
                                    <ActionTag action={entry.action} />
                                    {entry.target_id == null && <span className="log-target">{entry.target}</span>}
                                    {entry.target_id != null && <a className="log-target link" href={"/admin/players/" + entry.target_id}>{entry.target}</a>}
                                    <span className="log-details">{readableDetails(entry.details)}</span>
                                </li>
                            ))}
                        </ol>
                    </section>
                ))}
            </div>

            {feed.hasMore && <button className="ghost more" onClick={feed.loadMore}>Load older entries</button>}
        </>
    );
}
