import { useEffect, useRef } from "react";
import { CHAT_STATUS, clock, formatDate } from "../format.js";
import { PlayerLink } from "./PlayerBits.jsx";

function getLineClass(line, subject, picked) {
    const isSubject = line.username.toLowerCase() === subject.username.toLowerCase();

    return ["line", isSubject ? "subject" : "", line.status === "sent" ? "" : "flagged", line.id === picked ? "picked" : ""].join(" ");
}

export default function Lines({ lines, subject, picked }) {
    const list = useRef(null);

    useEffect(() => {
        const row = list.current.querySelector(".picked");
        if(row != null) {
            list.current.scrollTop = row.offsetTop - (list.current.clientHeight - row.offsetHeight) / 2;
        }
    }, []);

    return (
        <ol className="lines" ref={list}>
            {lines.map((line) => (
                <li key={line.id} className={getLineClass(line, subject, picked)}>
                    <time title={formatDate(line.created_at)}>{clock(line.created_at)}</time>
                    <PlayerLink id={line.penguin_id} name={line.username} />
                    <p>{line.message}</p>
                    {line.status !== "sent" && <em>{CHAT_STATUS[line.status]}</em>}
                </li>
            ))}
        </ol>
    );
}
