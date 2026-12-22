import { CHAT_STATUS, formatDate, getServerName } from "../format.js";
import { usePolling } from "../hooks/usePolling.js";
import { PenguinHead } from "./Art.jsx";
import { PlayerLink } from "./PlayerBits.jsx";

const SHOWN_MESSAGES = 40;

export default function RoomLog({ room, onPick }) {
    const { data: messages, isCurrent } = usePolling("/chat?" + new URLSearchParams({ room: room }), 4);
    const shown = isCurrent ? messages.slice(0, SHOWN_MESSAGES) : [];

    return (
        <ol className="room-log" aria-label="Chat in this room on every server">
            {isCurrent && shown.length === 0 && <li className="nothing">Nobody has said anything in here.</li>}
            {shown.map((message) => (
                <li key={message.id} className={message.status === "sent" ? "" : "flagged"}>
                    <PenguinHead penguin={message} size={40} />
                    <header>
                        <PlayerLink id={message.penguin_id} name={message.username} />
                        <span>{getServerName(message.server)}</span>
                        <time>{formatDate(message.created_at)}</time>
                    </header>
                    <p><button className="said" title="See what was said around it" onClick={() => onPick(message)}>{message.message}</button>{message.status !== "sent" && <em>{CHAT_STATUS[message.status]}</em>}</p>
                </li>
            ))}
        </ol>
    );
}
