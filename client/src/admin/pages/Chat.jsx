import { useState } from "react";
import { clock, groupByDay } from "../format.js";
import { useFeed, Chips } from "../components/Feed.jsx";
import { ChatTag } from "../components/Tags.jsx";
import { Penguin } from "../components/Art.jsx";
import PageHead from "../components/PageHead.jsx";

const STATUS_FILTERS = [
    { key: "", label: "Everything" },
    { key: "blocked", label: "Blocked" },
    { key: "warned", label: "Warned" },
    { key: "banned", label: "Auto bans" }
];

export default function Chat({ notify }) {
    const [status, setStatus] = useState("");
    const [search, setSearch] = useState("");
    const feed = useFeed("/chat", { status: status, search: search }, notify, 3);

    return (
        <>
            <PageHead title="Chat" detail="Every message said in game, newest first">
                <input className="search" placeholder="Search messages or names" value={search} onChange={(event) => setSearch(event.target.value)} />
            </PageHead>

            <div className="feed-bar">
                <Chips options={STATUS_FILTERS} value={status} onChange={setStatus} />
                <span className="live"><span className="live-dot" />Live</span>
            </div>

            {feed.entries != null && feed.entries.length === 0 && <div className="empty">No messages yet.</div>}

            <div className="day-groups feed">
                {groupByDay(feed.entries ?? []).map((group) => (
                    <section key={group.label}>
                        <h4 className="day">{group.label}</h4>
                        <ol className="chat-feed">
                            {group.entries.map((message) => (
                                <li key={message.id} className={"line-" + message.status + (feed.fresh.has(message.id) ? " fresh" : "")}>
                                    <time>{clock(message.created_at)}</time>
                                    <a className="speaker" href={message.penguin_id == null ? null : "/admin/players/" + message.penguin_id}>
                                        <Penguin color={message.penguin_color} size={34} />
                                        <span>{message.username}</span>
                                    </a>
                                    <span className="bubble">{message.message}</span>
                                    <span className="room-name">{message.room}</span>
                                    {message.status !== "sent" && <ChatTag status={message.status} />}
                                </li>
                            ))}
                        </ol>
                    </section>
                ))}
            </div>

            {feed.hasMore && <button className="ghost more" onClick={feed.loadMore}>Load older messages</button>}
        </>
    );
}
