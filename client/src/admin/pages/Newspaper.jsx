import { useState } from "react";
import { getWorld } from "../api.js";
import { formatDate, getSubmissionKind, timeAgo } from "../format.js";
import { useArrowKeys } from "../hooks/useArrowKeys.js";
import { useFeed } from "../hooks/useFeed.js";
import { useSending } from "../hooks/useSending.js";
import { useShortcut } from "../hooks/useShortcut.js";
import { isWaiting, sendLater } from "../later.js";
import { scrollPage } from "../route.js";
import { PenguinHead } from "../components/Art.jsx";
import { Panel } from "../components/Frames.jsx";
import Icon from "../components/Icon.jsx";
import PersonRow from "../components/PersonRow.jsx";
import PlayerCard from "../components/PlayerCard.jsx";
import { Empty, Pending } from "../components/States.jsx";

function getReadPath(id) {
    return `/submissions/${id}/handle`;
}

export default function Newspaper() {
    const [picked, setPicked] = useState(null);
    const [isOpen, setOpen] = useState(false);
    const incoming = useFeed("/submissions", { handled: "false" }, 10);
    const read = useFeed("/submissions", { handled: "true" }, 30);
    useSending();

    const waiting = (incoming.entries ?? []).filter((entry) => !isWaiting(getReadPath(entry.id)));
    const entries = [...waiting, ...(read.entries ?? [])];
    const shown = entries.find((entry) => entry.id === picked) ?? entries[0];
    const isUnread = shown != null && shown.handled_at == null;

    const markRead = () => {
        const place = waiting.indexOf(shown);
        setPicked((waiting[place + 1] ?? waiting[place - 1])?.id ?? null);
        sendLater(getReadPath(shown.id), `${getSubmissionKind(shown.kind)} from ${shown.username} marked as read`);
    };
    useArrowKeys(entries.map((entry) => entry.id), shown?.id, setPicked);
    useShortcut("r", markRead, isUnread);

    if(incoming.entries == null || read.entries == null) {
        return <Pending failed={incoming.failed || read.failed} />;
    }

    if(shown == null) {
        return <Empty title="No newspaper mail yet" />;
    }

    const pick = (id) => {
        setPicked(id);
        setOpen(true);
        scrollPage(0);
    };

    return (
        <div className="screen columns reports" data-open={isOpen}>
            <Panel className="list-card" title={<>Incoming<span className="count">{waiting.length}{incoming.hasMore && "+"}</span></>}>
                <nav aria-label="Newspaper mail">
                    <SubmissionRows entries={waiting} feed={incoming} shown={shown} onPick={pick} />
                    {read.entries.length > 0 && <h3>Read</h3>}
                    <SubmissionRows entries={read.entries} feed={read} shown={shown} onPick={pick} />
                </nav>
            </Panel>
            <Submission key={shown.id} entry={shown} onBack={() => setOpen(false)} />
            <PlayerCard key={shown.penguin_id} penguin={{ ...shown, id: shown.penguin_id }} decision={isUnread && <button className="button good" onClick={markRead}><Icon name="check" />Mark as read<kbd>R</kbd></button>} />
        </div>
    );
}

function SubmissionRows({ entries, feed, shown, onPick }) {
    return (
        <>
            {entries.map((entry) => (
                <PersonRow key={entry.id} penguin={entry} time={entry.created_at} isPicked={entry === shown} isFresh={feed.fresh.has(entry.id)} onClick={() => onPick(entry.id)}>
                    <span>{getSubmissionKind(entry.kind)}</span>
                </PersonRow>
            ))}
            {feed.hasMore && <button className="more" onClick={feed.loadMore}>Load older mail</button>}
        </>
    );
}

function Submission({ entry, onBack }) {
    const kind = getSubmissionKind(entry.kind);

    return (
        <Panel className="conversation" aria-label={kind}>
            <button className="button back phone-only" onClick={onBack}><Icon name="arrow-left" size={15} />All mail</button>
            <header>
                <PenguinHead penguin={entry} size={72} />
                <div>
                    <h1>{kind}</h1>
                    <p>From <a className="player-link" href={"/admin/players/" + entry.penguin_id}>{entry.username}</a>, <time title={formatDate(entry.created_at)}>{timeAgo(entry.created_at)}</time></p>
                    {entry.handled_by != null && <p>Read by {entry.handled_by}, <time title={formatDate(entry.handled_at)}>{timeAgo(entry.handled_at)}</time></p>}
                </div>
            </header>
            <div className="submission">
                {entry.has_picture && <img src={`/api/admin/submissions/${entry.id}/picture?world=${getWorld()}`} alt={`${kind} by ${entry.username}`} />}
                {!entry.has_picture && <p>{entry.message}</p>}
            </div>
        </Panel>
    );
}
