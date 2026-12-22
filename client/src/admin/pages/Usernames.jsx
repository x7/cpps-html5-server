import { useEffect, useRef, useState } from "react";
import { countOf, formatDate, timeAgo } from "../format.js";
import { ALL_ARROWS, useArrowKeys } from "../hooks/useArrowKeys.js";
import { usePolling } from "../hooks/usePolling.js";
import { useSending } from "../hooks/useSending.js";
import { useShortcut } from "../hooks/useShortcut.js";
import { isWaiting, sendLater } from "../later.js";
import { Panel } from "../components/Frames.jsx";
import PersonRow from "../components/PersonRow.jsx";
import { PlayerPhoto } from "../components/PlayerBits.jsx";
import { Empty, Pending } from "../components/States.jsx";
import Tabs from "../components/Tabs.jsx";

const SHOWN_REVIEWS = 12;
const LISTS = [{ key: false, label: "New" }, { key: true, label: "Denied" }];

function getPath(penguin, action) {
    return `/usernames/${penguin.id}/${action}`;
}

export default function Usernames() {
    const [denied, setDenied] = useState(false);
    const [picked, setPicked] = useState(null);
    const { data: result, isCurrent, failed } = usePolling("/usernames?denied=" + denied, 10);
    useSending();

    const penguins = (isCurrent ? result.penguins : []).filter((penguin) => !isWaiting(getPath(penguin, "accept")) && !isWaiting(getPath(penguin, "deny")));
    const shown = penguins.find((penguin) => penguin.id === picked) ?? penguins[0];
    const left = isCurrent ? result.total - result.penguins.length + penguins.length : 0;

    const review = (penguin, action, message) => {
        const place = penguins.indexOf(penguin);
        setPicked((penguins[place + 1] ?? penguins[place - 1])?.id ?? null);
        sendLater(getPath(penguin, action), `${penguin.username} ${message}`);
    };

    const accept = (penguin) => review(penguin, "accept", "accepted");
    const deny = (penguin) => review(penguin, "deny", "denied");
    useArrowKeys(penguins.map((penguin) => penguin.id), shown?.id, setPicked, ALL_ARROWS);
    useShortcut("a", () => accept(shown), shown != null);
    useShortcut("d", () => deny(shown), shown != null && !denied);

    return (
        <div className="screen page names">
            <section>
                <header>
                    <h1>Names</h1>
                    <p>{left > 0 && `${left.toLocaleString()} ${denied ? "denied" : "to check"}. `}Until a name is accepted, other players see P and the ID.</p>
                    <Tabs label="Names" options={LISTS} value={denied} onChange={setDenied} />
                </header>
                {!isCurrent && <Pending failed={failed} />}
                {isCurrent && penguins.length === 0 && <Panel><Empty title={denied ? "No denied names" : "Every name has been checked"}>{denied ? "Names you deny are kept here, so you can still accept them." : "New ones show up here by themselves."}</Empty></Panel>}
                {penguins.length > 0 && (
                    <ul className="lineup">
                        {penguins.map((penguin) => <Name key={penguin.id} penguin={penguin} denied={denied} isPicked={penguin === shown} onPick={() => setPicked(penguin.id)} onAccept={() => accept(penguin)} onDeny={() => deny(penguin)} />)}
                    </ul>
                )}
            </section>
            <Reviews />
        </div>
    );
}

function Name({ penguin, denied, isPicked, onPick, onAccept, onDeny }) {
    const row = useRef(null);

    useEffect(() => {
        if(isPicked) {
            row.current.scrollIntoView({ block: "nearest" });
        }
    }, [isPicked]);

    return (
        <li ref={row} className={isPicked ? "name picked" : "name"} onMouseDown={onPick}>
            <PlayerPhoto penguin={penguin} size={220} />
            <a className="name-tag" href={"/admin/players/" + penguin.id}>{penguin.username}</a>
            <p title={formatDate(penguin.created_at)}>P{penguin.id}, joined {timeAgo(penguin.created_at)}</p>
            <p className="warn">{penguin.same_ip > 0 && `${countOf(penguin.same_ip, "other penguin")} on this IP`}</p>
            <div className="name-actions">
                {!denied && <button className="button danger" onClick={onDeny}>Deny{isPicked && <kbd>D</kbd>}</button>}
                <button className="button good" onClick={onAccept}>Accept{isPicked && <kbd>A</kbd>}</button>
            </div>
        </li>
    );
}

function Reviews() {
    const { data: accepted } = usePolling("/log?action=accept+username", 30);
    const { data: refused } = usePolling("/log?action=deny+username", 30);
    const reviews = [...(accepted ?? []), ...(refused ?? [])].sort((first, second) => second.id - first.id).slice(0, SHOWN_REVIEWS);

    if(reviews.length === 0) {
        return null;
    }

    return (
        <Panel className="reviews" title="Reviewed">
            {reviews.map((review) => (
                <PersonRow key={review.id} penguin={review} name={review.target} href={review.target_id == null ? "/admin/players" : "/admin/players/" + review.target_id} time={review.created_at}>
                    <span>{review.action === "accept username" ? "Accepted" : "Denied"} by {review.moderator}</span>
                </PersonRow>
            ))}
        </Panel>
    );
}
